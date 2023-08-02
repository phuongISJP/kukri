const mobileDevices = [
    'Android',
    'iPhone',
    'iPad',
    'iPod',
    'BlackBerry',
    'Windows Phone'
]
const osName = [
    'Mac OS X',
    'Windows NT',
    'Android',
    'Linux',
    'Windows Phone',
    'BlackBerry'
];
export const detectDeviceInfo = () => {
    const userAgent = navigator.userAgent;
    const isMobile = mobileDevices.some(device => userAgent.includes(device));
    const osRegex = new RegExp(`(${osName.join('|')})\\s([\\d|\\.|_]+)`, 'ig');
    const match = userAgent.match(osRegex);
    const os = match ? match[0] : 'Unknown';
    return {isMobile, os};
};