import type {
    AccessorColumnDef,
    DisplayColumnDef,
    GroupColumnDef,
} from '@tanstack/react-table';
import type { ReactNode } from 'react';

export type FixedPosition = 'left' | 'right';


export type FixedColType = {
	fixed?: FixedPosition;
	gap?: number;
	width?: number | string;
	index?: string;
};

export type ColRelatedProps = {
	fixed?: FixedPosition;
	cellId?: string;
	width?: number;
	gap?: number;
};

export type ExtendedDisplayColumnDef<TData, TValue> = DisplayColumnDef<
	TData,
	TValue
> &
	ColRelatedProps;
export type ExtendedGroupColumnDef<TData, TValue> = GroupColumnDef<
	TData,
	TValue
> &
	ColRelatedProps;
export type ExtendedAccessorColumnDef<TData, TValue> = AccessorColumnDef<
	TData,
	TValue
> &
	ColRelatedProps;

export type ExtendedColumnDef<TData, TValue> =
	| ExtendedDisplayColumnDef<TData, TValue>
	| ExtendedGroupColumnDef<TData, TValue>
	| ExtendedAccessorColumnDef<TData, TValue>;


/**
 * Props for the DataTable component.
 *
 * @template TData - The type of data for each row.
 * @template TValue - The type of value for each column.
 */
export interface DataTableProps<TData, TValue> {
	/**
	 * The columns configuration for the data table.
	 */
	columns: ExtendedColumnDef<TData, TValue>[];

	/**
	 * The data to be displayed in the table.
	 */
	data: TData[];

	/**
	 * Optional callback function that is called when a row is clicked.
	 *
	 * @param data - The data of the clicked row.
	 */
	onRowClick?: (data: TData) => void;

	/**
	 * Optional flag indicating whether the table is in a loading state.
	 */
	isLoading?: boolean;

	/**
	 * Optional configuration for the empty state of the table.
	 */
	empty?: {
		/**
		 * The title to display when the table is empty.
		 */
		title?: string;

		/**
		 * The subtitle to display when the table is empty.
		 */
		subtitle?: string;

		/**
		 * The icon to display when the table is empty.
		 */
		icon?: ReactNode;
	};

	/**
	 * Optional component to render for responsive design.
	 */
	responsiveComponent?: ReactNode;

	/**
	 * viewCheckboxColumn optional field to render checkbox on the each cell
	 */

	viewCheckboxColumn?: boolean | null;
}



export function getCommonPinningStyles<TData, TValue>(
	fixedColumn: Record<number, FixedColType>,
	columns: ExtendedColumnDef<TData, TValue>[],
	index: number,
): React.CSSProperties {
	const columnConfig = fixedColumn[index];

	if (!columnConfig) {
		return {};
	}

	if (columnConfig.fixed) {
		const position = columnConfig.fixed;
		const gap = columnConfig.gap ?? 0;
		const width = columnConfig.width;
		const zIndex = position === 'right' ? `${columns.length - index}` : '1';

		return {
			position: 'sticky',
			[position]: `${gap}px`,
			...(width && { width: typeof width === 'number' ? `${width}px` : width }),
			zIndex,
		} as React.CSSProperties;
	}

	return columnConfig.width
		? {
				width:
					typeof columnConfig.width === 'number'
						? `${columnConfig.width}px`
						: columnConfig.width,
			}
		: {};
}