// appwrite/config.js
import { Client, Databases, ID } from 'appwrite';

// ========================================
// 🔧 APPWRITE CONFIGURATION
// ========================================
export const appwriteConfig = {
    endpoint: 'https://fra.cloud.appwrite.io/v1',
    projectId: '68e986db00202fd4e800',
    databaseId: '68e9896b002062cc8c50',
    collectionId: 'enquiries'
};

// ========================================
// 📧 EMAILJS CONFIGURATION
// ========================================
export const emailConfig = {
    serviceId: 'service_nry596u',
    adminTemplateId: 'template_05uhy48',
    userTemplateId: 'template_pirmqzg',
    publicKey: '2joKUiRiC8XlptAxp',
    adminEmail: 'aqmatechnologies@gmail.com'
};

// ========================================
// Initialize Appwrite Client
// ========================================
const client = new Client()
    .setEndpoint(appwriteConfig.endpoint)
    .setProject(appwriteConfig.projectId);

export const databases = new Databases(client);

// ========================================
// Generate unique enquiry ID
// ========================================
export const generateEnquiryId = () => {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 9999).toString().padStart(4, '0');
    return `ENQ${timestamp}${random}`;
};

// ========================================
// Create enquiry in Appwrite Database
// ========================================
export const createEnquiry = async (formData) => {
    try {
        const enquiryId = generateEnquiryId();

        const result = await databases.createDocument(
            appwriteConfig.databaseId,
            appwriteConfig.collectionId,
            ID.unique(),
            {
                enquiryId,
                name: formData.name,
                email: formData.email,
                phone: formData.phone || '',
                message: formData.message,
                status: 'pending',
                createdAt: new Date().toISOString()
            }
        );

        return {
            success: true,
            data: result,
            enquiryId,
            source: 'appwrite'
        };
    } catch (error) {
        console.error("❌ Error creating enquiry:", error);

        // Better error messages
        if (error.message.includes('CORS')) {
            throw new Error('CORS_ERROR: Server configuration issue');
        }

        if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
            throw new Error('NETWORK_ERROR: Unable to connect to server');
        }

        throw new Error(error.message || 'Failed to create enquiry');
    }
};

// ========================================
// 🔥 NEW: Create enquiry with fallback
// ========================================
export const createEnquiryWithFallback = async (formData) => {
    try {
        // Try Appwrite first
        const result = await createEnquiry(formData);
        console.log("✅ Appwrite save successful");
        return result;
    } catch (error) {
        console.warn("⚠️ Appwrite failed, using fallback mode:", error.message);

        // Fallback: Generate ID but don't save to database
        // EmailJS will still send the email
        const enquiryId = generateEnquiryId();

        return {
            success: true,
            data: null,
            enquiryId,
            source: 'fallback',
            warning: 'Saved via email only. Database temporarily unavailable.',
            originalError: error.message
        };
    }
};

// ========================================
// 🔥 NEW: Retry logic for failed requests
// ========================================
export const createEnquiryWithRetry = async (formData, maxRetries = 3) => {
    let lastError;

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
            console.log(`📤 Attempt ${attempt}/${maxRetries} to submit enquiry...`);
            const result = await createEnquiry(formData);
            console.log(`✅ Success on attempt ${attempt}`);
            return result;
        } catch (error) {
            lastError = error;
            console.warn(`⚠️ Attempt ${attempt} failed:`, error.message);

            // Don't retry on CORS errors (config issue, not network)
            if (error.message.includes('CORS')) {
                console.warn("🚫 CORS error detected - skipping retries");
                break;
            }

            // Wait before retrying (exponential backoff)
            if (attempt < maxRetries) {
                const delay = Math.min(1000 * Math.pow(2, attempt - 1), 5000);
                console.log(`⏳ Waiting ${delay}ms before retry...`);
                await new Promise(resolve => setTimeout(resolve, delay));
            }
        }
    }

    // All retries failed, use fallback
    console.warn("❌ All retry attempts failed, using fallback mode");
    return await createEnquiryWithFallback(formData);
};