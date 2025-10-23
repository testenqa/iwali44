import React, { createContext, useContext, useState } from 'react'

const LanguageContext = createContext()

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en')

  const t = (key, params = {}) => {
    const translations = {
      en: {
        'New Sale': 'New Sale',
        'Customers': 'Customers',
        'Items & Inventory': 'Items & Inventory',
        'Reports & Overview': 'Reports & Overview',
        'Manage your customer information and balances': 'Manage your customer information and balances',
        'Search customers by name or phone...': 'Search customers by name or phone...',
        'Sync Contacts': 'Sync Contacts',
        'Export VCF': 'Export VCF',
        'Open in new tab': 'Open in new tab',
        'Imports all selected contacts from your device': 'Imports all selected contacts from your device',
        'Manage your store\'s products and inventory': 'Manage your store\'s products and inventory',
        'Items': 'Items',
        'Add New Item': 'Add New Item',
        'Groceries': 'Groceries',
        'Vegetables': 'Vegetables',
        'Fruits': 'Fruits',
        'Dairy': 'Dairy',
        'Beverages': 'Beverages',
        'Snacks': 'Snacks',
        'Household': 'Household',
        'Personal Care': 'Personal Care',
        'Other': 'Other',
        'View Template': 'View Template',
        'Upload Delivery Sheet': 'Upload Delivery Sheet',
        'Welcome back! Here\'s your store overview': 'Welcome back! Here\'s your store overview',
        'Today\'s Revenue': 'Today\'s Revenue',
        'Total Customers': 'Total Customers',
        'Amount Due': 'Amount Due',
        'Advance Received': 'Advance Received',
        'To be collected': 'To be collected',
        'Customer advances': 'Customer advances',
        'All time': 'All time',
        '{{count}} sales today': '{{count}} sales today',
        'No customers found': 'No customers found',
        'Add a customer through the \'New Sale\' page.': 'Add a customer through the \'New Sale\' page.',
        'No deliveries recorded yet': 'No deliveries recorded yet',
        'Upload your first inventory sheet above': 'Upload your first inventory sheet above',
        'Opened a new tab. Use \'Sync Contacts\' there to allow contacts access.': 'Opened a new tab. Use \'Sync Contacts\' there to allow contacts access.',
        'Your browser does not support direct contacts access. Use Chrome on Android or upload CSV/VCF from Customers.': 'Your browser does not support direct contacts access. Use Chrome on Android or upload CSV/VCF from Customers.',
        'No contacts selected.': 'No contacts selected.',
        'Imported {{count}} new contacts.': 'Imported {{count}} new contacts.',
        'All contacts are already up to date.': 'All contacts are already up to date.',
        'Could not access device contacts. Try opening in a new tab or upload CSV/VCF.': 'Could not access device contacts. Try opening in a new tab or upload CSV/VCF.',
      },
      hi: {
        'New Sale': 'नई बिक्री',
        'Customers': 'ग्राहक',
        'Items & Inventory': 'सामान और सूची',
        'Reports & Overview': 'रिपोर्ट और अवलोकन',
        'Manage your customer information and balances': 'अपने ग्राहक की जानकारी और बैलेंस प्रबंधित करें',
        'Search customers by name or phone...': 'ग्राहकों को नाम या फोन से खोजें...',
        'Sync Contacts': 'कॉन्टैक्ट सिंक करें',
        'Export VCF': 'VCF एक्सपोर्ट करें',
        'Open in new tab': 'नए टैब में खोलें',
        'Imports all selected contacts from your device': 'आपके डिवाइस से सभी चयनित कॉन्टैक्ट आयात करता है',
        'Manage your store\'s products and inventory': 'अपने स्टोर के उत्पादों और सूची का प्रबंधन करें',
        'Items': 'सामान',
        'Add New Item': 'नया सामान जोड़ें',
        'Groceries': 'किराना',
        'Vegetables': 'सब्जियां',
        'Fruits': 'फल',
        'Dairy': 'डेयरी',
        'Beverages': 'पेय',
        'Snacks': 'नाश्ता',
        'Household': 'घरेलू',
        'Personal Care': 'व्यक्तिगत देखभाल',
        'Other': 'अन्य',
        'View Template': 'टेम्प्लेट देखें',
        'Upload Delivery Sheet': 'डिलीवरी शीट अपलोड करें',
        'Welcome back! Here\'s your store overview': 'वापस स्वागत है! यहां आपका स्टोर अवलोकन है',
        'Today\'s Revenue': 'आज की आय',
        'Total Customers': 'कुल ग्राहक',
        'Amount Due': 'बकाया राशि',
        'Advance Received': 'अग्रिम प्राप्त',
        'To be collected': 'एकत्र करना है',
        'Customer advances': 'ग्राहक अग्रिम',
        'All time': 'सभी समय',
        '{{count}} sales today': 'आज {{count}} बिक्री',
        'No customers found': 'कोई ग्राहक नहीं मिला',
        'Add a customer through the \'New Sale\' page.': '\'नई बिक्री\' पेज के माध्यम से ग्राहक जोड़ें।',
        'No deliveries recorded yet': 'अभी तक कोई डिलीवरी दर्ज नहीं की गई',
        'Upload your first inventory sheet above': 'अपनी पहली इन्वेंटरी शीट ऊपर अपलोड करें',
        'Opened a new tab. Use \'Sync Contacts\' there to allow contacts access.': 'नया टैब खोला गया। कॉन्टैक्ट एक्सेस की अनुमति देने के लिए वहां \'सिंक कॉन्टैक्ट\' का उपयोग करें।',
        'Your browser does not support direct contacts access. Use Chrome on Android or upload CSV/VCF from Customers.': 'आपका ब्राउज़र प्रत्यक्ष कॉन्टैक्ट एक्सेस का समर्थन नहीं करता। Android पर Chrome का उपयोग करें या ग्राहकों से CSV/VCF अपलोड करें।',
        'No contacts selected.': 'कोई कॉन्टैक्ट चयनित नहीं।',
        'Imported {{count}} new contacts.': '{{count}} नए कॉन्टैक्ट आयात किए गए।',
        'All contacts are already up to date.': 'सभी कॉन्टैक्ट पहले से ही अपडेट हैं।',
        'Could not access device contacts. Try opening in a new tab or upload CSV/VCF.': 'डिवाइस कॉन्टैक्ट तक पहुंच नहीं बना सके। नए टैब में खोलने का प्रयास करें या CSV/VCF अपलोड करें।',
      }
    }

    let translation = translations[language][key] || key
    
    // Replace parameters
    Object.keys(params).forEach(param => {
      translation = translation.replace(`{{${param}}}`, params[param])
    })
    
    return translation
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}
