export const isContactPickerSupported = () => {
  return 'contacts' in navigator && 'ContactsManager' in window;
};

export const pickAllContacts = async () => {
  if (!isContactPickerSupported()) {
    throw new Error('Contact picker not supported');
  }

  try {
    const contacts = await navigator.contacts.select(['name', 'tel', 'email'], {
      multiple: true
    });
    
    return contacts.map(contact => ({
      name: contact.name?.[0] || '',
      phone: contact.tel?.[0] || '',
      email: contact.email?.[0] || ''
    }));
  } catch (error) {
    console.error('Error picking contacts:', error);
    throw error;
  }
};

export const filterNewByPhone = (deviceContacts, existingCustomers) => {
  const existingPhones = new Set(existingCustomers.map(customer => customer.phone));
  
  return deviceContacts.filter(contact => {
    const phone = contact.phone?.replace(/\D/g, '');
    return phone && !existingPhones.has(phone);
  });
};
