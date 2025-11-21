import { UiPath } from 'uipath-sdk';

let sdk = new UiPath({
baseUrl: import.meta.env.VITE_UIPATH_BASE_URL,
orgName: import.meta.env.VITE_UIPATH_ORG_NAME,
tenantName: import.meta.env.VITE_UIPATH_TENANT_NAME,
secret: import.meta.env.VITE_UIPATH_ACCESS_TOKEN
});

/**
* Initialize or reinitialize the SDK with runtime configuration
*/
export const initializeSdk = (config: {
baseUrl: string;
orgName: string;
tenantName: string;
token: string;
}): void => {
sdk = new UiPath({
  baseUrl: import.meta.env.VITE_UIPATH_BASE_URL,
  orgName: import.meta.env.VITE_UIPATH_ORG_NAME,
  tenantName: import.meta.env.VITE_UIPATH_TENANT_NAME,
  secret: import.meta.env.VITE_UIPATH_ACCESS_TOKEN
});
console.log('UiPath SDK initialized with runtime config');
};

export default sdk;