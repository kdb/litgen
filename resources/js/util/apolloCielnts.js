import fetch from 'cross-fetch';

export const getFbiToken = async (setToken) => {
    const data = await fetch(`${location.origin}/token`);
    const jsonData = await data.json();
    setToken(jsonData.access_token);
};

export default {};
