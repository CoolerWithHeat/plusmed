import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DependLinksAPI, DependLinksError } from "@/services/_authenticated/depend-link";
import type { UserInfo } from "@/types/auth-user";
import { openShareWindow } from "@/utils/share/share-user-info";
import { useQuery } from "@tanstack/react-query";
import {
	Copy,
	Download,
	Link as LinkIcon,
	QrCode,
	Share2
} from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import QRCode from "react-qr-code";
import { toast } from "sonner";

interface QRCodeShareProps {
  open: boolean;
  onClose: () => void;
  userId?: number;
  userRole?: string;
  userInfo?: UserInfo,
  title?: string;
  description?: string;
  image?: string;
}

const {getDependLinks} = new DependLinksAPI()

export function QRCodeShare({
  open,
  onClose,
  userId,
  userInfo,
  title = "XMed.uz",
  description = "XMed.uz",
  image,
}: QRCodeShareProps) {
  const {t} = useTranslation();
  const [shareUrl, setShareUrl] = useState<string>("");
  const [isCopying, setIsCopying] = useState(false);
  const [activeTab, setActiveTab] = useState("qr");

  // Generate share data based on user role
  const getShareData = () => {
    const baseUrl = "https://xmed.uz";
    
    if (userId) {
      return {
        link: `${baseUrl}/profile/${userId}`,
        metaTitle: userInfo?.fullName 
          ? `${userInfo?.fullName} - ${title}`
          : title,
        metaDescription: userInfo?.speciality 
          ? `${userInfo?.speciality} | ${description}`
          : description,
        image,
      };
    }
    
    return {
      link: baseUrl,
      metaTitle: title,
      metaDescription: description,
      image,
    };
  };

  const { isLoading, error, refetch } = useQuery({
    queryKey: ["dynamic-link", userId],
    queryFn: async () => {
      const shareData = getShareData();
      try {
        const result = await getDependLinks(shareData);
        setShareUrl(result.shortLink);
        return result;
      } catch (error) {
        if (error instanceof DependLinksError) {
		  toast.error(t("share.error.title", {
			description: error.message,
		  }))
        }
        throw error;
      }
    },
    enabled: open && !!userId,
    retry: 1,
  });

  // Handle share action
  const handleShare = async () => {
    if (!shareUrl) {
	  toast.error(t("share.error.title"), {
		 description: t("share.error.noUrl"),
	  })
      return;
    }

    const shareDetails = {
      title: title,
      text: description,
      url: shareUrl,
    };

    await openShareWindow(shareDetails);
  };

  // Handle copy to clipboard
  const handleCopy = async () => {
    if (!shareUrl) return;

    setIsCopying(true);
    try {
      await navigator.clipboard.writeText(shareUrl);
	  toast.success(t("share.copied.title"), {
        description: t("share.copied.description"),
      });
    } catch (error) {
	  toast.error(t("share.error.copyFailed"));
    } finally {
      setIsCopying(false);
    }
  };

  // Handle download QR code
  const handleDownloadQR = () => {
    const svg = document.getElementById("qr-code-svg");
    if (!svg) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const img = new Image();

    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx?.drawImage(img, 0, 0);
      const pngFile = canvas.toDataURL("image/png");
      
      const downloadLink = document.createElement("a");
      downloadLink.download = `xmed-qr-${userId || "share"}.png`;
      downloadLink.href = pngFile;
      downloadLink.click();
    };

    img.src = "data:image/svg+xml;base64," + btoa(svgData);
  };


  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {t("share.title")}
          </DialogTitle>
          <DialogDescription>
            {t("share.description")}
          </DialogDescription>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="qr" className="flex items-center gap-2">
              <QrCode className="h-4 w-4" />
              {t("share.tabs.qr")}
            </TabsTrigger>
            <TabsTrigger value="link" className="flex items-center gap-2">
              <LinkIcon className="h-4 w-4" />
              {t("share.tabs.link")}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="qr" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-center">
                  {t("share.qr.title")}
                </CardTitle>
                <CardDescription className="text-center">
                  {t("share.qr.description")}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col items-center space-y-4">
                {isLoading ? (
                  <div className="flex flex-col items-center space-y-4">
                    <Skeleton className="h-[200px] w-[200px] rounded-lg" />
                    <Skeleton className="h-4 w-48" />
                  </div>
                ) : error ? (
                  <div className="flex flex-col items-center space-y-4 text-center">
                    <div className="rounded-full bg-red-100 p-4">
                      <Share2 className="h-8 w-8 text-red-600" />
                    </div>
                    <p className="text-sm text-red-600">
                      {t("share.error.generationFailed")}
                    </p>
                    <Button onClick={() => refetch()} variant="outline">
                      {t("share.retry")}
                    </Button>
                  </div>
                ) : (
                  <>
                    <div className="rounded-lg border p-4">
                      <QRCode
                        id="qr-code-svg"
                        value={shareUrl || "https://xmed.uz"}
                        size={200}
                        level="H"
                        fgColor="#2d2756"
                        bgColor="transparent"
                      />
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        onClick={handleDownloadQR}
                        disabled={!shareUrl}
                      >
                        <Download className="mr-2 h-4 w-4" />
                        {t("share.download")}
                      </Button>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="link" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>{t("share.link.title")}</CardTitle>
                <CardDescription>
                  {t("share.link.description")}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    value={shareUrl || t("share.generating")}
                    readOnly
                    className="font-montserrat text-sm font-medium"
                  />
                  <Button
                    onClick={handleCopy}
                    disabled={!shareUrl || isCopying}
                    variant="outline"
                    size="icon"
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>


        <DialogFooter className="flex flex-col sm:flex-row gap-2">
          <Button
            onClick={handleShare}
            disabled={!shareUrl || isLoading}
            className="flex-1"
          >
            <Share2 className="mr-2 h-4 w-4" />
            {t("share.button")}
          </Button>
          <Button onClick={onClose} variant="outline" className="flex-1">
            {t("share.close")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}