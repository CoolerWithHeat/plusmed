import { t } from "i18next";
import { Component, type ErrorInfo, type ReactNode } from "react";
import { Outlet } from "react-router";
import { Button } from "@/components";
import { cn } from "@/lib/utils";

interface Props {
	readonly children?: ReactNode;
}

interface State {
	readonly hasError: boolean;
	readonly error?: Error;
}

class ErrorBoundaryLayout extends Component<Props, State> {
	constructor(props: Props) {
		super(props);
		this.state = { hasError: false };
	}

	static getDerivedStateFromError(error: Error): State {
		return { hasError: true, error };
	}

	componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
		// Log to error reporting service here
		console.error("Error caught by boundary:", error, errorInfo);
	}

	private resetErrorBoundary = () => {
		this.setState({ hasError: false });
		window.location.reload();
	};

	render(): ReactNode {
		if (this.state.hasError) {
			return (
				<div
					className={cn(
						"p-5 flex flex-col items-center justify-center min-h-screen space-y-3",
						this.props.children && "min-h-full",
					)}
				>
					<h1 className="text-2xl font-bold text-destructive">
						{t("auth.errors.something_went_wrong")}
					</h1>
					<p className="mt-2 text-gray-600">{this.state.error?.message}</p>
					<Button type="button" onClick={this.resetErrorBoundary}>
						{t("share.retry")}
					</Button>
				</div>
			);
		}

		return this.props.children ?? <Outlet />;
	}
}

export { ErrorBoundaryLayout };
