export const detectDeviceInfo = () => {
    const userAgent = navigator.userAgent;
    const isMobile = /Android|iPhone|iPad|iPod|BlackBerry|Windows Phone/i.test(userAgent);

    const os = /Mac/.test(navigator.platform) ? 'Mac OS'
        : /Win/.test(navigator.platform) ? 'Windows'
            : /Linux/.test(navigator.platform) ? 'Linux'
                : /Android/.test(userAgent) ? 'Android'
                    : /iPhone|iPad|iPod/.test(userAgent) ? 'iOS'
                        : /BlackBerry/.test(userAgent) ? 'BlackBerry'
                            : /Windows Phone/.test(userAgent) ? 'Windows Phone'
                                : 'Unknown';

    const osVersionRegex = /(Mac OS X|Windows NT|Android|Linux|Windows Phone|BlackBerry).*?([\d._]+)/;
    const match = userAgent.match(osVersionRegex);
    const osVersion = match && match[2] ? match[2] : 'Không xác định';


    return {isMobile, os, osVersion};
};
