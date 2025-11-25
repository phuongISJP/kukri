export const AUTH_SELECTORS = {
  signIn: {
    form: 'form[data-testid="sign-in-form"], form.form-horizontal, form',
    emailInput: 'input[name="name"], input[type="email"], input#username',
    passwordInput: 'input[name="password"], input[type="password"], input#password',
    submitButton: 'button[type="submit"], button:has-text("Sign in"), button:has-text("Login")',
    rememberMeCheckbox: 'input[type="checkbox"][name="isRemembered"]',
    forgotPasswordLink: 'a:has-text("Reset now"), a:has-text("Forgot"), a:has-text("Reset")',
    errorMessage: '.alert-danger, .alert-message, .error-message, [role="alert"]',
  },
  signUp: {
    // Tabs
    individualTab: 'a[href="#tab-vertical-individual"]',
    corporationTab: 'a[href="#tab-vertical-corporation"]',
    individualForm: '#tab-vertical-individual form',
    corporationForm: '#tab-vertical-corporation form',

    // Common fields (both individual and corporation)
    form: '#tab-vertical-individual form.form-horizontal',
    emailInput: '#tab-vertical-individual input[name="email"]',
    passwordInput: '#tab-vertical-individual input[name="password"]',
    termsCheckbox: '#tab-vertical-individual input[type="checkbox"][name="agree"]',
    submitButton: '#tab-vertical-individual button:has-text("Sign Up")',
    passwordToggle: '#tab-vertical-individual .password-visibility-icon',

    // Country selection (Indonesia only)
    countryRadio: 'input[name="country"]',
    countryLabel: '.ui-radio.ui-radio-success label',

    // Website/Blog selection (Individual only)
    haveWebsiteYes: '#tab-vertical-individual input[name="haveSite"][value="1"]',
    haveWebsiteNo: '#tab-vertical-individual input[name="haveSite"][value="0"]',

    // Website fields (Individual with website and Corporation)
    siteUrlSchemeDropdown: '#tab-vertical-individual button:has-text("https://"), #tab-vertical-individual button:has-text("http://")',
    siteUrlSchemeHttp: '#tab-vertical-individual a:has-text("http://")',
    siteUrlSchemeHttps: '#tab-vertical-individual a:has-text("https://")',
    siteUrlInput: '#tab-vertical-individual input[name="siteUrl"]',
    fullSiteUrlInput: '#tab-vertical-individual input[name="fullSiteUrl"]',
    siteNameInput: '#tab-vertical-individual input[name="siteName"]',

    // Facebook fields (Individual without website)
    facebookUserNameInput: '#tab-vertical-individual input[name="facebookUserName"]',
    firstNameInput: '#tab-vertical-individual input[name="firstName"]',
    lastNameInput: '#tab-vertical-individual input[name="lastName"]',

    // Corporation specific fields
    corporateNameInput: '#tab-vertical-corporation input[name="corporateName"]',
    corporationEmailInput: '#tab-vertical-corporation input[name="email"]',
    corporationPasswordInput: '#tab-vertical-corporation input[name="password"]',
    corporationSiteUrlInput: '#tab-vertical-corporation input[name="siteUrl"]',
    corporationSiteNameInput: '#tab-vertical-corporation input[name="siteName"]',
    corporationTermsCheckbox: '#tab-vertical-corporation input[type="checkbox"][name="agree"]',
    corporationSubmitButton: '#tab-vertical-corporation button:has-text("Sign Up")',

    // Messages
    successMessage: '.success-message, .alert-success',
    errorMessage: '.alert-danger',
    urlNotAccessibleError: '#tab-vertical-individual p:has-text("URL is not accessible")',
    emailInvalidError: '#tab-vertical-individual p:has-text("Email is not correct")',
    passwordLengthError: '#tab-vertical-individual p:has-text("Password length should be between 6 and 32")',
    requiredError: '#tab-vertical-individual p:has-text("Required")',

    // Indonesia popup
    popup: 'at-popup',
    popupTitle: 'at-popup h4',
    popupMessage: 'at-popup p',
    popupClose: 'at-popup button:has-text("Close")',
    popupConfirm: 'at-popup button:has-text("Register for Indonesia")',

    // Validation states
    invalidInput: 'input.ng-invalid',
    validInput: 'input.ng-valid',

    // Legacy/compatibility selectors
    confirmPasswordInput: 'input[name="confirmPassword"], input[name="password_confirmation"]',
    usernameInput: 'input[name="username"]',
  },
  accountActivation: {
    successMessage: 'h3:has-text("Your account is activated!")',
    signInButton: 'button:has-text("Sign in now")',
    errorMessage: 'h3:has-text("Activation link is not correct or expired.")',
    resendActivationLink: 'a:has-text("Resend Activation Link")',
    pageTitle: 'h5:has-text("Activate Publisher Account")',
    logo: 'a:has-text("ACCESSTRADE")',
    loader: 'app-loader',
    formContainer: '.form-container',
    authContainer: '.auth-container',
    mainContainer: '.main-container',
  },
};

/**
 * Dashboard Page Selectors
 */
export const DASHBOARD_SELECTORS = {
  header: {
    container: '#site-head, header, [data-testid="header"]',
    logo: '.logo, [data-testid="logo"]',
    userMenu: '.user-menu, [data-testid="user-menu"]',
    userAvatar: '.user-avatar, [data-testid="user-avatar"]',
    accountMenuDropdown: '#dropdownMenu, button[ngbDropdownToggle]',
    accountMenuPanel: '#menu-panel.menu-list, [ngbDropdownMenu].menu-list',
    signOutButton: 'a:has-text("Sign out"), a:has-text("Logout"), button:has-text("Sign out"), button:has-text("Logout")',
    notifications: '.notifications, [data-testid="notifications"]',
  },
  sidebar: {
    container: '.sidebar, nav, [data-testid="sidebar"]',
    menuItem: '.menu-item, [data-testid="menu-item"]',
    dashboard: 'a:has-text("Dashboard")',
    campaigns: 'a:has-text("Campaigns")',
    reports: 'a:has-text("Reports")',
    accountSettings: 'a:has-text("Account"), a:has-text("Settings")',
    payments: 'a:has-text("Payments")',
  },
  main: {
    container: 'main, [data-testid="main-content"]',
    breadcrumb: '.breadcrumb, [data-testid="breadcrumb"]',
    pageTitle: 'h1, [data-testid="page-title"]',
  },
};

/**
 * Campaign Page Selectors
 */
export const CAMPAIGN_SELECTORS = {
  listing: {
    table: '.campaign-table, table, [data-testid="campaign-table"]',
    row: 'tr.campaign-row, tbody tr',
    campaignName: '.campaign-name, [data-testid="campaign-name"]',
    advertiser: '.advertiser-name, [data-testid="advertiser"]',
    status: '.campaign-status, [data-testid="status"]',
    commission: '.commission-rate, [data-testid="commission"]',
  },
  search: {
    container: 'app-campaigns-search, [data-testid="campaign-search"]',
    input: 'input[name="keyword"], input[type="search"]',
    searchButton: 'button[type="submit"], button:has-text("Search")',
    clearButton: 'button:has-text("Clear"), button[type="reset"]',
  },
  details: {
    container: '.campaign-details, [data-testid="campaign-details"]',
    title: 'h2.campaign-title, [data-testid="campaign-title"]',
    description: '.campaign-description, [data-testid="description"]',
    creativeLinks: '.creative-links, [data-testid="creative-links"]',
    joinButton: 'button:has-text("Join"), button:has-text("Apply")',
  },
};

/**
 * Report Page Selectors
 */
export const REPORT_SELECTORS = {
  conversionReport: {
    table: '.cv-table, table[data-testid="conversion-table"]',
    tableRow: 'tr.table-row, tbody tr',
    tableHeader: 'thead th',
    pagination: '.pagination, [data-testid="pagination"]',
    exportButton: 'button:has-text("Export"), button:has-text("Download")',
  },
  filters: {
    container: '.filter-container, [data-testid="filters"]',
    filterTab: '.filter-tab, [data-testid="filter-tab"]',
    activeFilterTab: '.filter-tab.active, [data-testid="filter-tab"].active',
    dateRangePicker: '.date-range-picker, [data-testid="date-range"]',
    applyButton: 'button:has-text("Apply"), button:has-text("Filter")',
    resetButton: 'button:has-text("Reset"), button:has-text("Clear")',
  },
  campaignConversion: {
    panel: '.campaign-conversion, [data-testid="campaign-conversion"]',
    panelShow: '.campaign-conversion.panel-show',
    closeButton: 'button.close, [data-testid="close-panel"]',
  },
  fieldPreferences: {
    modal: '.field-preferences-modal, [data-testid="field-preferences"]',
    checkbox: 'input[type="checkbox"]',
    saveButton: 'button:has-text("Save")',
    cancelButton: 'button:has-text("Cancel")',
  },
};

/**
 * Account Settings Selectors
 */
export const ACCOUNT_SELECTORS = {
  publisherAccount: {
    form: 'form[data-testid="publisher-account"], form',
    nameInput: 'input[name="name"], input[name="accountName"]',
    emailInput: 'input[name="email"], input[type="email"]',
    phoneInput: 'input[name="phone"], input[type="tel"]',
    saveButton: 'button[type="submit"], button:has-text("Save")',
    successMessage: '.success-message, .alert-success',
  },
  bankAccount: {
    form: 'form[data-testid="bank-account"], form',
    bankNameInput: 'input[name="bankName"]',
    accountNumberInput: 'input[name="accountNumber"]',
    accountHolderInput: 'input[name="accountHolder"]',
    addButton: 'button:has-text("Add"), button:has-text("Create")',
    deleteButton: 'button:has-text("Delete"), button:has-text("Remove")',
  },
  sites: {
    table: '.sites-table, table',
    row: 'tr.site-row, tbody tr',
    addSiteButton: 'button:has-text("Add Site"), button:has-text("Create Site")',
    editButton: 'button:has-text("Edit"), a:has-text("Edit")',
    deleteButton: 'button:has-text("Delete"), button:has-text("Remove")',
  },
};

/**
 * Payment Page Selectors
 */
export const PAYMENT_SELECTORS = {
  history: {
    table: '.payment-table, table',
    row: 'tr.payment-row, tbody tr',
    amount: '.payment-amount, [data-testid="amount"]',
    status: '.payment-status, [data-testid="status"]',
    date: '.payment-date, [data-testid="date"]',
  },
  invoice: {
    downloadButton: 'button:has-text("Download"), a:has-text("Download")',
    viewButton: 'button:has-text("View"), a:has-text("View")',
  },
};

/**
 * Common UI Component Selectors
 */
export const COMMON_SELECTORS = {
  loading: '.loading, .spinner, [data-loading="true"]',
  toast: '.toast, .notification, [role="alert"]',
  modal: '.modal, [role="dialog"]',
  modalClose: '.modal button.close, [data-testid="modal-close"]',
  dropdown: '.dropdown, [data-testid="dropdown"]',
  button: {
    primary: 'button.btn-primary, [data-testid="primary-button"]',
    secondary: 'button.btn-secondary, [data-testid="secondary-button"]',
    danger: 'button.btn-danger, [data-testid="danger-button"]',
  },
  form: {
    submitButton: 'button[type="submit"]',
    resetButton: 'button[type="reset"]',
    cancelButton: 'button:has-text("Cancel")',
  },
};

/**
 * Combined selectors object for convenient access
 */
export const SELECTORS = {
  auth: AUTH_SELECTORS,
  dashboard: DASHBOARD_SELECTORS,
  campaign: CAMPAIGN_SELECTORS,
  report: REPORT_SELECTORS,
  account: ACCOUNT_SELECTORS,
  payment: PAYMENT_SELECTORS,
  common: COMMON_SELECTORS,
};

/**
 * Helper function to build data-testid selector
 */
export function testId(id: string): string {
  return `[data-testid="${id}"]`;
}

/**
 * Helper function to build class selector
 */
export function byClass(className: string): string {
  return `.${className}`;
}

/**
 * Helper function to build role selector
 */
export function byRole(role: string, name?: string): string {
  if (name) {
    return `[role="${role}"][name="${name}"]`;
  }
  return `[role="${role}"]`;
}

/**
 * Helper function to build text selector
 */
export function byText(text: string, exact: boolean = false): string {
  if (exact) {
    return `text="${text}"`;
  }
  return `text=${text}`;
}
