import axios from 'axios';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { getState, getCity } from '../constant/apiRoutes';

const useCountries = (countryId, stateId) => {
  const { options } = useSelector((state) => state.country);
  const [state, setState] = useState([]);
  const [city, setCity] = useState([]);

  async function getStates(val) {
    const { data: res } = await axios.post(getState, { countryId: val });
    setState(res?.state);
  }
  async function getCities(val) {
    const { data: res } = await axios.post(getCity, { stateId: val });
    setCity(res?.city);
  }

  useEffect(() => {
    if (countryId !== '') getStates(countryId);
  }, [countryId]);

  useEffect(() => {
    if (stateId !== '') getCities(stateId);
  }, [stateId]);

  return { options, state, city, getStates, getCities };
};

export default useCountries;
