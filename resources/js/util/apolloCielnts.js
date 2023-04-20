import fetch from 'cross-fetch';

export const getFbiToken = async (setData) => {
    const data = await fetch('https://auth.dbc.dk/oauth/token', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            'Authorization': 'Basic ' + btoa('c3119369-23ff-473c-ba5e-c2d51641870b:36e3a511f070581bdef6319aecdfb760b4bb5d970e49fee933b9e580210bf650')
        },
        body: 'grant_type=password&username=@&password=@'
    })
    const jsonData = await data.json();
    setData(jsonData.access_token);
};

export default {};
