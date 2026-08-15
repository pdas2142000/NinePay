/**Local Import */
import { gatewayLoadingHtml } from './loadingHtml';

const html = JSON.stringify(gatewayLoadingHtml);

export const gatewayInjectedScript = `
(function () {
    function checkUrl() {
        if (window.location.href.indexOf('ninepay.in/airpay-payment-status') !== -1) {
            window.stop();
            document.documentElement.innerHTML = ${html};
        }
    }
    setInterval(checkUrl, 10);
})();
true;
`;
