import axios, { isAxiosError } from 'axios';
import { toast } from 'react-toastify';
import { getState, getCity as cityApi, stripePayementPaid, paidPlanIntent } from '../constant/apiRoutes';
import { resellerDashboardRoutes, sellerDashboardRoutes } from '../constant/routes';
import AlertOptions from './AlertOptions';
import Swal from 'sweetalert2';
import NoProduct from '@/assets/images/vectors/download.png';

export function getExtension(filename) {
  return filename.split('.').pop();
}

export const optimisticUpdateWishlist = (slug, newWishlistState, data) => {
  let updatedData = JSON.parse(JSON.stringify(data));
  const itemIndex = data.findIndex((item) => item.slug === slug);
  if (itemIndex !== -1) {
    updatedData[itemIndex].wishlist = newWishlistState;
  }
  return updatedData;
};

export const handleError = (error) => {
  const alertOptions = new AlertOptions();
  if (isAxiosError(error)) {
    if (error?.response?.status === 401) {
      Swal.fire(alertOptions.error('Session is Expired redirecting in 2 seconds'));
      setTimeout(() => {
        localStorage.removeItem('auth');
        location.assign('/');
      }, 2000);
    } else if (error?.response?.status === 402) {
      Swal.fire(alertOptions.error(error.response.data.message));
    } else if (error.message) {
      Swal.fire(alertOptions.error(error.response.data.message));
      return;
    }
  } else {
    Swal.fire(alertOptions.error(error.message));
  }
};

export function createChatId(a, b) {
  if (a.charCodeAt(0) > b.charCodeAt(0)) {
    return `${b}_${a}`;
  } else {
    return `${a}_${b}`;
  }
}

export function handleFirebaseError(error) {
  toast.error(error.message);
}

export async function generateChatId({ url, userUrl }) {
  const sortedStrings = [url, userUrl].sort((a, b) => a.localeCompare(b));
  return sortedStrings.join('_');
}

export const decodeAndProcessToken = (token, delimiter, divisor) => {
  const decodedToken = atob(token);
  const tokenParts = decodedToken.split(delimiter);
  tokenParts[0] = parseInt(tokenParts[0]) / divisor;
  return tokenParts.join(delimiter);
};

export const priceFormater = (price) => {
  const Rupees = new Intl.NumberFormat('ur-PK', {
    style: 'currency',
    currency: 'PKR',
    currencyDisplay: 'symbol',
  });
  if (isNaN(price)) {
    return Rupees.format(0);
  } else {
    return Rupees.format(price);
  }
};

export const getStates = async (countryId) => {
  try {
    const { data } = await axios.post(getState, { countryId });
    if (data.error === false) {
      return data?.state;
    } else {
      return [];
    }
  } catch (error) {
    handleError(error);
  }
};

export const getCity = async (stateId) => {
  try {
    const { data } = await axios.post(cityApi, { stateId });
    if (data.error === false) {
      return data?.city;
    } else {
      return [];
    }
  } catch (error) {
    handleError(error);
  }
};

export function showHiddenEmail(email) {
  // Split the email into username and domain parts
  const parts = email.split('@');
  const username = parts[0];
  const domain = parts[1];

  // Determine the length of the username
  const usernameLength = username.length;

  // Display the first two characters of the username followed by asterisks
  const displayedUsername = username.substring(0, 4) + '*'.repeat(usernameLength - 4);

  // Reveal the full domain
  const displayedDomain = domain;

  // Return the displayed email
  return `${displayedUsername}@${displayedDomain}`;
}

export async function updatePaymentStatus({ code, transaction_id, token }) {
  try {
    if (!code || !transaction_id || !token) {
      return;
    }
    await axios.post(stripePayementPaid, { code, transaction_id }, { headers: { Authorization: token } });
  } catch (error) {
    handleError(error);
  }
}

export async function updatePlanPaymentStatus({ transaction_id, token, navigate, userType }) {
  try {
    await axios.post(paidPlanIntent, { transaction_id }, { headers: { Authorization: token } });
    navigate(userType === 2 ? `${sellerDashboardRoutes.dashboard}/${sellerDashboardRoutes.home}` : `${resellerDashboardRoutes.dashboard}/${resellerDashboardRoutes.home}`);
  } catch (error) {
    handleError(error);
  }
}

export const handleImageError = (e, className = '') => {
  e.target.src = NoProduct;
  e.target.className += ` ${className}`;
};

export function formatTime(time) {
  if (time) {
    const [hour, mins] = time.split(':');
    return `${parseInt(hour) % 12 == 0 ? 12 : hour % 12}:${mins} ${hour > 11 ? 'PM' : 'AM'}`;
  }
  return;
}

export function optimisticUpdateRating(rating, totalRating, totalReviews, ratings) {
  const wholeTotalRating = totalRating * totalReviews;
  const newTotalRating = wholeTotalRating + rating;
  const positive = (ratings['positiveRating'] / 100) * wholeTotalRating;
  const neutral = (ratings['neutralRating'] / 100) * wholeTotalRating;
  const negative = (ratings['negativeRating'] / 100) * wholeTotalRating;

  const newRatings = {
    positiveRating: Math.floor((positive / newTotalRating) * 100),
    neutralRating: Math.floor((neutral / newTotalRating) * 100),
    negativeRating: Math.floor((negative / newTotalRating) * 100),
  };

  if (rating > 3) {
    newRatings.positiveRating = Math.floor(((positive + rating) / newTotalRating) * 100);
  } else if (rating < 3) {
    newRatings.negativeRating = Math.floor(((negative + rating) / newTotalRating) * 100);
  } else {
    newRatings.neutralRating = Math.floor(((neutral + rating) / newTotalRating) * 100);
  }

  return [Math.floor(newTotalRating / (totalReviews + 1)), newRatings];
}
