import fetch from 'cross-fetch';

export const getFbiToken = async (setData) => {
    const data = await fetch('https://auth.dbc.dk/oauth/token', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            'Authorization': 'Basic ' + btoa('CLIENT_ID')
        },
        body: 'grant_type=password&username=@&password=@'
    })
    const jsonData = await data.json();
    setData(jsonData.access_token);
};

export default {};
