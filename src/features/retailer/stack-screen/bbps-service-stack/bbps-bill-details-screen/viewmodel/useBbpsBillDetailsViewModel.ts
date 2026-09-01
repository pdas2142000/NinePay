/**Hooks */
import { useInvalidateQueries, useScrollHandler } from '@hooks';

/**Libraries */
import { RouteProp, useRoute } from '@react-navigation/native';
import dayjs from 'dayjs';
import { useMemo, useRef, useState } from 'react';
import DeviceInfo from 'react-native-device-info';

/**Types */
import type { ContentStackParamList } from '@navigation/navigationTypes';
import { navigate } from '@navigation/navigationService';

/**Context */
import { useToast } from '@store/toast/toast.selector';
import { useWallet } from '@store/wallet/wallet.selector';
import { useAuth } from '@store/auth-session/authSession.selector';

/**Local Imports */
import { usePayBbpsBill } from '../api/bbpsBillDetails.query';
import type { BbpsBillPaymentRequestDto } from '../model/bbpsBillDetails.dto';
import { homeKeys } from '@features/retailer/tab-screen/home-screen/api/home.key';

type BbpsBillDetailsRoute = RouteProp<
    ContentStackParamList,
    'BbpsBillDetailsScreen'
>;

const parsePaise = (amount?: string | null) => {
    const value = Number(amount);
    return Number.isFinite(value) && value >= 0 ? value : null;
};

const formatRupees = (amount: number) =>
    `₹${amount.toLocaleString('en-IN', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    })}`;

const formatBillDate = (date?: string | null) => {
    if (!date || !dayjs(date).isValid()) return '—';
    return dayjs(date).format('DD MMM YYYY');
};

const isTrue = (value: string | boolean | null | undefined) =>
    value === true || String(value).toLowerCase() === 'true';

const normalizeLabel = (value: string) =>
    value.toLowerCase().replace(/[^a-z0-9]/g, '');

const DUMMY_IMEI = '490154203237518';

const useBbpsBillDetailsViewModel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const { invalidate } = useInvalidateQueries();
    const { showToast } = useToast();
    const { walletDetails } = useWallet();
    const { extractUserData, userId } = useAuth();
    const {
        billFetchResponse,
        billerMetadata,
        serviceId,
        subServiceId,
        billerName,
        billerIcon,
        customerMobile,
        customerEmail,
        isDirectPay = false,
    } = useRoute<BbpsBillDetailsRoute>().params;
    const bill = billFetchResponse.billerResponse;
    const fetchedAmountInPaise = parsePaise(bill?.billAmount);
    const fetchedAmountInRupees = (fetchedAmountInPaise ?? 0) / 100;
    const [isConfirmVisible, setIsConfirmVisible] = useState(false);
    const [paymentAmount, setPaymentAmount] = useState(() =>
        String(fetchedAmountInRupees || ''),
    );
    const { mutateAsync: payBill, isPending: isPaymentPending } =
        usePayBbpsBill();
    const paymentGuardRef = useRef(false);

    const billDetails = [
        bill?.billNumber
            ? { label: 'Bill Number', value: bill.billNumber }
            : null,
        bill?.billPeriod
            ? { label: 'Bill Period', value: bill.billPeriod }
            : null,
        bill?.billDate
            ? { label: 'Bill Date', value: formatBillDate(bill.billDate) }
            : null,
        bill?.dueDate
            ? { label: 'Due Date', value: formatBillDate(bill.dueDate) }
            : null,
    ].filter((item): item is { label: string; value: string } => item !== null);

    const additionalInfo = billFetchResponse.additionalInfo?.info ?? [];
    const getAdditionalValue = (...labels: string[]) => {
        const normalizedLabels = labels.map(normalizeLabel);
        return additionalInfo.find((item) =>
            normalizedLabels.includes(normalizeLabel(item.infoName)),
        )?.infoValue;
    };

    const tagStatus = getAdditionalValue('Tag Status');
    // const isTagActive = !tagStatus || tagStatus.toUpperCase() === 'ACTIVE';
    const agentPaymentChannel =
        billerMetadata.billerPaymentChannels?.paymentChannelList?.find(
            ({ paymentChannelName }) =>
                paymentChannelName.toUpperCase() === 'AGT',
        );
    const directPayMinAmount = agentPaymentChannel
        ? Number(agentPaymentChannel.minAmount) / 100
        : Number.NaN;
    const directPayMaxAmount = agentPaymentChannel
        ? Number(agentPaymentChannel.maxAmount) / 100
        : Number.NaN;
    const minTopUp = Number(
        getAdditionalValue(
            'Minimum Amount for Top-up',
            'Minimum Recharge Amount',
        ) ?? (isDirectPay ? directPayMinAmount : undefined),
    );
    const maxTopUp = Number(
        getAdditionalValue(
            'Maximum Permissible Recharge Amount',
            'Maximum Recharge Amount',
        ) ?? (isDirectPay ? directPayMaxAmount : undefined),
    );
    const formattedTopUpRange =
        Number.isFinite(minTopUp) && Number.isFinite(maxTopUp)
            ? `${formatRupees(minTopUp)} - ${formatRupees(maxTopUp)}`
            : null;

    const paymentModes =
        billerMetadata.billerPaymentModes?.paymentModeList ?? [];
    const selectedPaymentMode =
        paymentModes.find(
            ({ paymentModeName }) => paymentModeName.toUpperCase() === 'CASH',
        )?.paymentModeName ?? null;
    const supportsPaymentChannel =
        billerMetadata.billerPaymentChannels?.paymentChannelList?.some(
            ({ paymentChannelName }) =>
                paymentChannelName.toUpperCase() === 'AGT',
        ) ?? false;
    const isBillerActive =
        !billerMetadata.billerStatus ||
        billerMetadata.billerStatus.toUpperCase() === 'ACTIVE';
    const amountInRupees = Number(paymentAmount);
    const amountInPaise = Number.isFinite(amountInRupees)
        ? Math.round(amountInRupees * 100)
        : 0;
    const interchangeFee = billerMetadata.interchangeFeeCCF1;
    const availableBalance = Number(walletDetails?.payInAvailableBalance ?? 0);
    const hasEnoughBalance = availableBalance >= amountInRupees;
    const acceptsAdhocAmount = isTrue(billerMetadata.billerAdhoc);
    const paymentExactness =
        billerMetadata.billerPaymentExactness?.trim() ||
        (acceptsAdhocAmount ? '' : 'Exact');
    const normalizedExactness = paymentExactness.toLowerCase();
    const canEditAmount = acceptsAdhocAmount || normalizedExactness !== 'exact';

    const amountValidationError = useMemo(() => {
        if (!Number.isFinite(amountInRupees) || amountInRupees <= 0) {
            return 'Enter a valid payment amount.';
        }
        if (Number.isFinite(minTopUp) && amountInRupees < minTopUp) {
            return `Minimum permitted amount is ${formatRupees(minTopUp)}.`;
        }
        if (Number.isFinite(maxTopUp) && amountInRupees > maxTopUp) {
            return `Maximum permitted amount is ${formatRupees(maxTopUp)}.`;
        }
        if (
            normalizedExactness === 'exact' &&
            amountInRupees !== fetchedAmountInRupees
        ) {
            return `This biller accepts exactly ${formatRupees(
                fetchedAmountInRupees,
            )}.`;
        }
        if (
            (normalizedExactness.includes('above') ||
                normalizedExactness === 'exactup') &&
            amountInRupees < fetchedAmountInRupees
        ) {
            return `Amount must be at least ${formatRupees(
                fetchedAmountInRupees,
            )}.`;
        }
        if (
            (normalizedExactness.includes('below') ||
                normalizedExactness === 'exactdown') &&
            amountInRupees > fetchedAmountInRupees
        ) {
            return `Amount cannot exceed ${formatRupees(
                fetchedAmountInRupees,
            )}.`;
        }
        return null;
    }, [
        amountInRupees,
        fetchedAmountInRupees,
        maxTopUp,
        minTopUp,
        normalizedExactness,
    ]);

    const paymentBlockReason = useMemo(() => {
        if (!bill || fetchedAmountInPaise === null) {
            return 'A valid payable amount was not returned by the biller.';
        }
        if (amountValidationError) return amountValidationError;
        if (!isBillerActive) return 'This biller is currently unavailable.';
        if (!supportsPaymentChannel) {
            return 'This biller does not support the mobile payment channel.';
        }
        if (!selectedPaymentMode) {
            return 'No supported payment mode is available for this biller.';
        }
        if (!/^\d{10}$/.test(customerMobile)) {
            return 'A valid customer mobile number is required for payment.';
        }
        if (!userId) {
            return 'Your session could not be identified. Please sign in again.';
        }
        if (!hasEnoughBalance) {
            return 'Your NinePay wallet balance is insufficient for this payment.';
        }
        return null;
    }, [
        amountValidationError,
        bill,
        fetchedAmountInPaise,
        hasEnoughBalance,
        isBillerActive,
        selectedPaymentMode,
        supportsPaymentChannel,
        customerMobile,
        userId,
    ]);

    const openPaymentConfirmation = () => {
        if (paymentBlockReason) {
            showToast('error', paymentBlockReason);
            return;
        }
        setIsConfirmVisible(true);
    };

    const buildPaymentPayload =
        async (): Promise<BbpsBillPaymentRequestDto> => {
            const [ip, mac] = await Promise.all([
                DeviceInfo.getIpAddress().catch(() => ''),
                DeviceInfo.getMacAddress().catch(() => ''),
            ]);
            const authenticatedUser = extractUserData();

            return {
                requestId: billFetchResponse.requestId,
                billerId: billerMetadata.billerId,
                userId,
                serviceId: String(serviceId),
                subServiceId: String(subServiceId),
                customerMobile,
                customerEmail: customerEmail || authenticatedUser?.email || '',
                device: {
                    app: 'NINEPAY',
                    imei: DUMMY_IMEI,
                    initChannel: 'AGT',
                    ip,
                    os: DeviceInfo.getSystemName().toLowerCase(),
                    mac,
                },
                inputParams: billFetchResponse.inputParams?.input ?? [],
                billerResponse: {
                    amountOptions: bill?.amountOptions?.option ?? [],
                    billAmount: bill?.billAmount ?? '',
                    billDate: bill?.billDate ?? '',
                    billNumber: bill?.billNumber ?? '',
                    billPeriod: bill?.billPeriod ?? '',
                    customerName: bill?.customerName ?? '',
                    dueDate: bill?.dueDate ?? '',
                },
                additionalInfo: billFetchResponse.additionalInfo?.info ?? [],
                billerAdhoc: acceptsAdhocAmount,
                amountPaise: amountInPaise,
                customerConvenienceFee: 0,
                ccf1Fee: 0,
                currency: '356',
                paymentMode: selectedPaymentMode ?? 'CASH',
                paymentChannel: 'AGT',
                paymentAccountInfo: customerMobile,
                remitterName:
                    authenticatedUser?.name ?? bill?.customerName ?? 'Customer',
                customerConsent: true,
                quickPay: isDirectPay,
                splitPay: false,
                amountTags: [],
                paymentInfo: [],
            };
        };

    const handlePayment = async () => {
        if (paymentGuardRef.current || isPaymentPending) return;
        if (paymentBlockReason) {
            showToast('error', paymentBlockReason);
            return;
        }

        paymentGuardRef.current = true;

        try {
            const response = await payBill(await buildPaymentPayload());

            if (response.responseCode !== '000') {
                showToast(
                    'error',
                    response.errorInfo?.errorMessage ||
                        response.responseReason ||
                        'BBPS payment could not be completed.',
                );
                return;
            }

            setIsConfirmVisible(false);
            showToast(
                'success',
                response.responseReason ||
                    'BBPS payment completed successfully.',
            );
            navigate('PaymentStatusScreen', {
                type: 'BBPS',
                bbpsPaymentResponse: response,
                paidAt: new Date().toISOString(),
            });
        } catch (error) {
            console.error(error);
            showToast('error', 'Something went wrong. Please try again');
        } finally {
            // Refresh wallet balance and BBPS history after every payment attempt.
            await Promise.all([invalidate(homeKeys.walletStatus(userId))]);
            paymentGuardRef.current = false;
        }
    };

    return {
        scrollY,
        onScroll,
        scrollRef,
        billFetchResponse,
        billerName,
        billerIcon,
        bill,
        billDetails,
        additionalInfo,
        formattedAmount: Number.isFinite(amountInRupees)
            ? formatRupees(amountInRupees)
            : '₹0.00',
        amountLabel: 'Total payable',
        rechargeAmount: formatRupees(amountInRupees || 0),
        hasCcf1Fee: Boolean(interchangeFee),
        isDirectPay,
        tagStatus,
        formattedTopUpRange,
        amountValidationError,
        selectedPaymentMode,
        availableBalance: formatRupees(availableBalance),
        // acceptsAdhocAmount,
        // paymentExactness,
        canEditAmount,
        paymentAmount,
        setPaymentAmount: (value: string) =>
            setPaymentAmount(value.replace(/[^0-9.]/g, '')),
        paymentBlockReason,
        isConfirmVisible,
        setIsConfirmVisible,
        openPaymentConfirmation,
        handlePayment,
        isPaymentPending,
    };
};

export default useBbpsBillDetailsViewModel;
