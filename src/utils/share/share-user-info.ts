interface ShareDetails {
  title: string;
  text: string;
  url: string;
  warning?: string;
}

interface NavigatorShare {
  share?: (data: ShareData) => Promise<void>;
}

interface ShareData {
  title?: string;
  text?: string;
  url?: string;
}

export const openShareWindow = async (shareDetails: ShareDetails): Promise<boolean> => {
  const navigatorWithShare = navigator as Navigator & NavigatorShare;
  
  if (navigatorWithShare.share) {
    try {
      const shareData: ShareData = {
        title: shareDetails.title,
        text: shareDetails.text,
        url: shareDetails.url,
      };
      await navigatorWithShare.share(shareData);
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.log(`Oops! I couldn't share to the world because: ${error.message}`);
      } else {
        console.log(`Oops! I couldn't share to the world because: ${error}`);
      }
    }
    return true;
  } else {
    await navigator.clipboard.writeText(shareDetails.url);
    return false;
  }
};

const onShare = async (deepLink: { data?: { shortLink?: string } }, intl: { formatMessage: (params: { id: string }) => string }): Promise<void> => {
  const shareDetails: ShareDetails = {
    title: "XMed.uz",
    text: "XMed.uz",
    url: deepLink?.data?.shortLink || '',
    warning: intl.formatMessage({ id: "browser.warning" }),
  };

  await openShareWindow(shareDetails);
};