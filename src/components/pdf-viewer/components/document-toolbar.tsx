import type { ToolbarPlugin, ToolbarSlot } from "@react-pdf-viewer/toolbar";
import { useTranslation } from "react-i18next";
import {
  ChevronsDown,
  ChevronsUp,
  DownloadCloud,
  Maximize2,
  ZoomInIcon,
  ZoomOutIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface Props {
  toolbarPluginInstance: ToolbarPlugin;
}

const DocumentViewerToolbar = ({ toolbarPluginInstance }: Props) => {
  const { t } = useTranslation();
  const { Toolbar } = toolbarPluginInstance;
  return (
    <div className="absolute top-2 right-5 md:left-1/2 md:transform md:-translate-x-1/2 z-10 bg-background border border-gray-200 rounded-md shadow-xs p-1 dark:bg-gray-800 dark:border-gray-700 w-max">
      <Toolbar>
        {(props: ToolbarSlot) => {
          const {
            Download,
            GoToNextPage,
            GoToPreviousPage,
            NumberOfPages,
            ZoomIn,
            ZoomOut,
            CurrentPageLabel,
            EnterFullScreen,
          } = props;

          return (
            <>
              {/* Mobile dropdown (shown only on small screens) - right aligned */}
              <div className="md:hidden">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex items-center gap-2"
                    >
                      <span>{t("pdfViewer.tools")}</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56" align="end">
                    <DropdownMenuLabel>
                      {t("pdfViewer.tools")}
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuGroup>
                      <ZoomOut>
                        {({ onClick }) => (
                          <DropdownMenuItem onClick={onClick}>
                            <ZoomOutIcon className="h-4 w-4 mr-2" />
                            <span>{t("pdfViewer.zoomOut")}</span>
                          </DropdownMenuItem>
                        )}
                      </ZoomOut>
                      <ZoomIn>
                        {({ onClick }) => (
                          <DropdownMenuItem onClick={onClick}>
                            <ZoomInIcon className="h-4 w-4 mr-2" />
                            <span>{t("pdfViewer.zoomIn")}</span>
                          </DropdownMenuItem>
                        )}
                      </ZoomIn>
                      <Download>
                        {({ onClick }) => (
                          <DropdownMenuItem onClick={onClick}>
                            <DownloadCloud className="h-4 w-4 mr-2" />
                            <span>{t("pdfViewer.download")}</span>
                          </DropdownMenuItem>
                        )}
                      </Download>
                    </DropdownMenuGroup>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              {/* Desktop toolbar (shown only on larger screens) - centered */}
              <div className="hidden md:flex items-center gap-1 min-w-max">
                <EnterFullScreen>
                  {({ onClick }) => (
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={onClick}
                          className="h-10 w-10"
                        >
                          <Maximize2 className="h-4 w-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        {t("pdfViewer.fullscreen")}
                      </TooltipContent>
                    </Tooltip>
                  )}
                </EnterFullScreen>

                <ZoomOut>
                  {({ onClick }) => (
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={onClick}
                          className="h-10 w-10"
                        >
                          <ZoomOutIcon className="h-4 w-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>{t("pdfViewer.zoomOut")}</TooltipContent>
                    </Tooltip>
                  )}
                </ZoomOut>

                <ZoomIn>
                  {({ onClick }) => (
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={onClick}
                          className="h-10 w-10"
                        >
                          <ZoomInIcon className="h-4 w-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>{t("pdfViewer.zoomIn")}</TooltipContent>
                    </Tooltip>
                  )}
                </ZoomIn>

                <GoToPreviousPage>
                  {({ onClick }) => (
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={onClick}
                          className="h-10 w-10"
                        >
                          <ChevronsUp className="h-4 w-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        {t("pdfViewer.previousPage")}
                      </TooltipContent>
                    </Tooltip>
                  )}
                </GoToPreviousPage>

                <Button
                  variant="outline"
                  className="h-10 px-3 text-sm font-medium"
                >
                  <CurrentPageLabel /> / <NumberOfPages />
                </Button>

                <GoToNextPage>
                  {({ onClick }) => (
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={onClick}
                          className="h-10 w-10"
                        >
                          <ChevronsDown className="h-4 w-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>{t("pdfViewer.nextPage")}</TooltipContent>
                    </Tooltip>
                  )}
                </GoToNextPage>

                <Download>
                  {({ onClick }) => (
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={onClick}
                          className="h-10 w-10"
                        >
                          <DownloadCloud className="h-4 w-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>{t("pdfViewer.download")}</TooltipContent>
                    </Tooltip>
                  )}
                </Download>
              </div>
            </>
          );
        }}
      </Toolbar>
    </div>
  );
};

export default DocumentViewerToolbar;
