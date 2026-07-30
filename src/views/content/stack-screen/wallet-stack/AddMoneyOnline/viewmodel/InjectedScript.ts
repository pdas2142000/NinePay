import { airpayLoadingHtml } from './loadingHtml';

const html = JSON.stringify(airpayLoadingHtml);

export const airpayInjectedScript = `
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
