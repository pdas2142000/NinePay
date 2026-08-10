export const gatewayLoadingHtml = `
<!DOCTYPE html>
<html>
<head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <style>
        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
        }

        body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
            background: #F8FAFC;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            padding: 24px;
        }

        .card {
            background: #FFFFFF;
            border-radius: 20px;
            padding: 36px 28px;
            width: 100%;
            max-width: 360px;
            text-align: center;
            box-shadow: 0 10px 25px -5px rgba(11, 27, 61, 0.08),
                0 8px 10px -6px rgba(11, 27, 61, 0.04);
            border: 1px solid #E2E8F0;
        }

        .spinner-container {
            position: relative;
            width: 72px;
            height: 72px;
            margin: 0 auto 24px;
        }

        .spinner-pulse {
            position: absolute;
            width: 100%;
            height: 100%;
            border-radius: 50%;
            background: rgba(0,102,255,.12);
            animation: pulse 1.8s infinite;
        }

        .spinner {
            position: absolute;
            inset: 10px;
            border: 3.5px solid #E2E8F0;
            border-top: 3.5px solid #0066FF;
            border-radius: 50%;
            animation: spin .8s linear infinite;
        }

        @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }

        @keyframes pulse {
            0% { transform: scale(.85); opacity:.8; }
            50% { transform: scale(1.15); opacity:.3; }
            100% { transform: scale(.85); opacity:.8; }
        }

        .title {
            font-size:18px;
            font-weight:700;
            margin-bottom:8px;
        }

        .subtitle {
            color:#64748B;
            font-size:14px;
        }
    </style>
</head>

<body>
    <div class="card">
        <div class="spinner-container">
            <div class="spinner-pulse"></div>
            <div class="spinner"></div>
        </div>

        <div class="title">Processing Payment</div>

        <div class="subtitle">
            Please wait while we safely verify your transaction status.
        </div>
    </div>
</body>
</html>
`;
