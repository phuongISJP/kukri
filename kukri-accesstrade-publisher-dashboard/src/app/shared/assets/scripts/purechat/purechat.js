"use strict";
window.purechatApi = {
    l: [],
    t: [],
    on: function () {
        this.l.push(arguments);
    }
};
var PureChat = (function () {
    function initChat() {
        var done = false;
        var script = document.createElement('script');
        script.async = true;
        script.type = 'text/javascript';
        script.src = 'https://app.purechat.com/VisitorWidget/WidgetScript';
        document.getElementsByTagName('HEAD').item(0).appendChild(script);
        script.onreadystatechange = script.onload = function (e) {
            if (!done && (!this.readyState || this.readyState == 'loaded' || this.readyState == 'complete')) {
                var w = new PCWidget({
                    c: '4defebf3-023b-46bd-ab54-a295bbcb4a5b',
                    f: true
                });
                done = true;
            }
        };
    }
    return initChat;
})();
exports.PureChat = PureChat;