import React from 'react'

export const IconLogoBurger = () => {
    return (
        <svg width="16" height="14" viewBox="0 0 16 14" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M16 0H0V2H16V0Z" fill="#50E3C2"/>
            <path d="M16 4H0V6H16V4Z" fill="#50E3C2"/>
            <path d="M16 8H0V10H16V8Z" fill="#50E3C2"/>
            <path d="M10 12H0V14H10V12Z" fill="#50E3C2"/>
        </svg>
    )
}

export const IconTrash = ({ props }) => {
    return (
        <svg {...props} width="18" height="21" viewBox="0 0 18 21" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 5H2.77778H17" stroke="#9B9B9B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M6 5V3C6 1.89543 6.67157 1 7.5 1H10.5C11.3284 1 12 1.89543 12 3V5M15 5V18.125C15 19.1605 14.2325 20 13.2857 20H4.71429C3.76751 20 3 19.1605 3 18.125V5H15Z" stroke="#9B9B9B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M7 10V15" stroke="#9B9B9B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M11 10V15" stroke="#9B9B9B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
    )
}

export const IconFoldout = ({show}) => {
    return (
        <svg style={{ transform: `rotateZ(${show ? '180deg' : '0deg'})`}} width="14" height="7" viewBox="0 0 14 7" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd" clipRule="evenodd" d="M7 7L0 0L14 0L7 7Z" fill="#026D80"/>
        </svg>
    )
}

export const IconInfo = () => {
    return (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M11 21C16.5228 21 21 16.5228 21 11C21 5.47715 16.5228 1 11 1C5.47715 1 1 5.47715 1 11C1 16.5228 5.47715 21 11 21Z" stroke="#03282F"/>
            <path d="M12 9H10V17H12V9Z" fill="#03282F"/>
            <path d="M12 5H10V7H12V5Z" fill="#03282F"/>
        </svg>
    )
}

export const IconQuestion = () => {
    return (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g clip-path="url(#clip0)">
            <path d="M11 22C17.0751 22 22 17.0751 22 11C22 4.92487 17.0751 0 11 0C4.92487 0 0 4.92487 0 11C0 17.0751 4.92487 22 11 22Z" fill="#FF6600"/>
            <path d="M9.25781 14.8516V14.4297C9.25781 13.8203 9.35156 13.3203 9.53906 12.9297C9.72656 12.5339 10.0755 12.1172 10.5859 11.6797C11.2943 11.0807 11.7396 10.6302 11.9219 10.3281C12.1094 10.026 12.2031 9.66146 12.2031 9.23438C12.2031 8.70312 12.0312 8.29427 11.6875 8.00781C11.349 7.71615 10.8594 7.57031 10.2188 7.57031C9.80729 7.57031 9.40625 7.61979 9.01562 7.71875C8.625 7.8125 8.17708 7.98698 7.67188 8.24219L7.21094 7.1875C8.19531 6.67188 9.22396 6.41406 10.2969 6.41406C11.2917 6.41406 12.0651 6.65885 12.6172 7.14844C13.1693 7.63802 13.4453 8.32812 13.4453 9.21875C13.4453 9.59896 13.3932 9.9349 13.2891 10.2266C13.1901 10.513 13.0417 10.7865 12.8438 11.0469C12.6458 11.3021 12.2188 11.7161 11.5625 12.2891C11.0365 12.737 10.6875 13.1094 10.5156 13.4062C10.349 13.7031 10.2656 14.099 10.2656 14.5938V14.8516H9.25781ZM8.875 17.1719C8.875 16.4635 9.1875 16.1094 9.8125 16.1094C10.1146 16.1094 10.3464 16.2005 10.5078 16.3828C10.6745 16.5651 10.7578 16.8281 10.7578 17.1719C10.7578 17.5052 10.6745 17.7656 10.5078 17.9531C10.3411 18.1354 10.1094 18.2266 9.8125 18.2266C9.54167 18.2266 9.31771 18.1458 9.14062 17.9844C8.96354 17.8177 8.875 17.5469 8.875 17.1719Z" fill="white"/>
            </g>
            <defs>
            <clipPath id="clip0">
            <rect width="22" height="22" fill="white"/>
            </clipPath>
            </defs>
        </svg>
    )
}

export const IconPencil = () => {
    return (
        <svg width="18" height="20" viewBox="0 0 18 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd" clipRule="evenodd" d="M11.1185 1.05554L14.7778 4.43332L4.7148 13.7222H1.05554V10.3444L11.1185 1.05554Z" stroke="#9B9B9B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M1.05554 18.4722H16.8889" stroke="#9B9B9B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>  
    )   
}

export const IconClose = ({ bgColor = "none", strokeColor = "#9B9B9B",...props}) => {
    console.log(strokeColor);
    
    return (
        <svg  {...props} width="18" height="18" viewBox="0 0 22 22" fill={bgColor} xmlns="http://www.w3.org/2000/svg">
            <path d="M11 21C16.5228 21 21 16.5228 21 11C21 5.47715 16.5228 1 11 1C5.47715 1 1 5.47715 1 11C1 16.5228 5.47715 21 11 21Z" stroke={bgColor} strokeWidth="2"/>
            <path d="M14.871 7.14636L7.03324 14.9841" stroke={strokeColor} strokeWidth="2" strokeLinecap="square"/>
            <path d="M7.41663 6.82263L15.2544 14.6604" stroke={strokeColor} strokeWidth="2" strokeLinecap="square"/>
        </svg>
    )
}

export const IconCheckmark = ({...props}) => {
    return (
        <svg width="20" height="20" viewBox="0 0 20 20" {...props} fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="10" cy="10" r="10" fill="#0191AC"/>
            <path fillRule="evenodd" clipRule="evenodd" d="M9.92981 14.8269H8.92456L7.45239 10.7784H6.4856V9.6084H8.27087L9.39697 12.723L12.0886 5.09851H13.2916L9.92981 14.8269Z" fill="#FFFFFF"/>
        </svg>
    )
}