import { firebaseConfig } from "@/config/fire-base-config";
import { DependLinksSuffix } from "@/enums/depend-links-suffix";
import axios, { AxiosResponse } from 'axios';

interface ISocialParams {
  link: string;
  metaTitle?: string;
  metaDescription?: string;
  image?: string;
}

interface DynamicLinkInfo {
  domainUriPrefix: string;
  link: string;
  androidInfo: {
    androidPackageName: string;
    androidFallbackLink: string;
  };
  iosInfo: {
    iosBundleId: string;
    iosAppStoreId?: string;
    iosFallbackLink: string;
  };
  socialMetaTagInfo?: {
    socialTitle?: string;
    socialDescription?: string;
    socialImageLink?: string;
  };
}

interface Suffix {
  option: DependLinksSuffix;
}

interface DynamicLinkRequest {
  dynamicLinkInfo: DynamicLinkInfo;
  suffix: Suffix;
}

interface FirebaseDynamicLinkResponse {
  shortLink: string;
  previewLink: string;
  warning?: Array<{
    warningCode: string;
    warningMessage: string;
  }>;
}

// Custom error class for better error handling
export class DependLinksError extends Error {
  constructor(
    message: string,
    public readonly code?: string,
    public readonly originalError?: unknown
  ) {
    super(message);
    this.name = 'DependLinksError';
  }
}

export class DependLinksAPI {
  
  /**
   * Creates a Firebase Dynamic Link with social metadata
   * @param socialData - Social parameters for the dynamic link
   * @returns Promise with the Firebase Dynamic Link response
   * @throws DependLinksError if the request fails
   */
  public static async getDeependLinks(
    socialData: ISocialParams
  ): Promise<FirebaseDynamicLinkResponse> {
    try {
      // Validate required parameters
      if (!socialData.link) {
        throw new DependLinksError('Link is required');
      }

      // Construct the full URL
      const url = `${firebaseConfig.firebaseShortLink}?key=${firebaseConfig.firebaseWebApiKey}`;
      
      // Prepare the request data
      const data: DynamicLinkRequest = {
        dynamicLinkInfo: {
          domainUriPrefix: firebaseConfig.firebaseDomainPrefix,
          link: socialData.link,
          androidInfo: {
            androidPackageName: firebaseConfig.androidPackageName,
            androidFallbackLink: socialData.link,
          },
          iosInfo: {
            iosBundleId: firebaseConfig.iosBundleId,
            iosAppStoreId: firebaseConfig.iosAppStoreId,
            iosFallbackLink: socialData.link,
          },
          socialMetaTagInfo: socialData.metaTitle || socialData.metaDescription || socialData.image ? {
            socialTitle: socialData.metaTitle,
            socialDescription: socialData.metaDescription,
            socialImageLink: socialData.image,
          } : undefined,
        },
        suffix: {
          option: DependLinksSuffix.UNGUESSABLE,
        },
      };

      // Make the API request
      const result: AxiosResponse<FirebaseDynamicLinkResponse> = await axios({
        url,
        method: "POST",
        data,
        headers: {
          'Content-Type': 'application/json',
        },
      });

      // Check for warnings in response
      if (result.data.warning && result.data.warning.length > 0) {
        console.warn('Firebase Dynamic Link warnings:', result.data.warning);
      }

      return result.data;

    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        // Handle Axios-specific errors
        const errorMessage = error.response?.data?.error?.message || error.message;
        const errorCode = error.response?.data?.error?.code;
        
        throw new DependLinksError(
          `Failed to create dynamic link: ${errorMessage}`,
          errorCode,
          error
        );
      } else if (error instanceof DependLinksError) {
        // Re-throw our custom errors
        throw error;
      } else {
        // Handle unexpected errors
        throw new DependLinksError(
          'An unexpected error occurred while creating dynamic link',
          undefined,
          error
        );
      }
    }
  }

  /**
   * Hook-style method for React components
   * Returns a function to create dynamic links
   */
  public useDependLinksCreate() {
    return {
      /**
       * Creates a dynamic link with the provided social data
       * @param socialData - Social parameters for the dynamic link
       */
      createLink: async (socialData: ISocialParams) => {
        return await DependLinksAPI.getDeependLinks(socialData);
      },
      
      /**
       * Creates a simple dynamic link without social metadata
       * @param link - The URL to create a dynamic link for
       */
      createSimpleLink: async (link: string) => {
        return await DependLinksAPI.getDeependLinks({
          link,
          metaTitle: undefined,
          metaDescription: undefined,
          image: undefined,
        });
      },
    };
  }

  /**
   * Static helper method to create a simple dynamic link
   * @param link - The URL to create a dynamic link for
   * @returns Promise with the short link
   */
  public static async createSimpleLink(link: string): Promise<string> {
    const result = await DependLinksAPI.getDeependLinks({
      link,
    });
    return result.shortLink;
  }

  /**
   * Static helper method to create a dynamic link with full social metadata
   * @param link - The URL
   * @param metaTitle - Social media title
   * @param metaDescription - Social media description
   * @param image - Social media image URL
   * @returns Promise with the Firebase Dynamic Link response
   */
  public static async createSocialLink(
    link: string,
    metaTitle: string,
    metaDescription: string,
    image: string
  ): Promise<FirebaseDynamicLinkResponse> {
    return await DependLinksAPI.getDeependLinks({
      link,
      metaTitle,
      metaDescription,
      image,
    });
  }
}