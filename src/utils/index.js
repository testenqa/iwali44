export const createPageUrl = (pageName) => {
  const pageMap = {
    'Dashboard': '/dashboard',
    'Customers': '/customers',
    'Items': '/items',
    'Inventory': '/inventory',
    'Reports': '/reports',
    'Returns': '/returns',
    'ShopOwner': '/shop-owner'
  };
  
  return pageMap[pageName] || '/';
};
