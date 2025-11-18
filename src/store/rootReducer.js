import layout from './layout';
import auth from './auth/store';
import categories from './category/slice';
import product from './product/slice';
import item from './item/slice';
import cart from './cart/slice';
import shop from './shop/slice';
import reseller from './reseller/slice';
import compare from './compare/slice';
import country from './country/slice';
import state from './state/slice';
import city from './city/slice';
import chat from './chat/slice';
import bank from './bank/slice';
import modals from './modals/slice';
import blog from './blog/slice';
import mall from './mall/slice';

const rootReducer = {
  layout,
  auth,
  categories,
  product,
  item,
  cart,
  shop,
  reseller,
  compare,
  country,
  state,
  city,
  chat,
  bank,
  modals,
  blog,
  mall,
};

export default rootReducer;
