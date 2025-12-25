import { useLayoutEffect, useState } from "react";
import type {
	ExtendedColumnDef,
	FixedColType,
} from "../../../types/data-table";

function useFixedColumns(columns: ExtendedColumnDef<any, any>[]): {
	[key: string]: FixedColType;
} {
	const [fixedColumns, setFixedColumns] = useState<{
		[key: string]: FixedColType;
	}>({});

	useLayoutEffect(() => {
		const columnFixedIndex: { [key: string]: FixedColType } = {};

		let leftGap = 0;
		let rightGap = 0;

		// Calculate fixed positions for left-aligned columns.
		columns.forEach((col) => {
			if (col.fixed === "left") {
				columnFixedIndex[col.cellId as string] = {
					index: col.cellId as string,
					width: col.width as number,
					gap: leftGap,
					fixed: "left",
				};
				leftGap += col.width as number; // Increase left gap by column width
			} else if (col.fixed !== "right") {
				// Non-fixed or default case.
				columnFixedIndex[col.cellId as string] = {
					index: col.cellId as string,
					width: col.width as number,
					gap: 0,
				};
			}
		});

		// Calculate fixed positions for right-aligned columns in reverse order.
		columns
			.slice()
			.reverse()
			.forEach((col) => {
				if (col.fixed === "right" && col.cellId) {
					columnFixedIndex[col.cellId as string] = {
						index: col.cellId as string,
						width: col.width as number,
						gap: rightGap,
						fixed: "right",
					};
					rightGap += col.width as number; // Increase right gap by column width
				}
			});

		setFixedColumns(columnFixedIndex); // Update state with fixed column positions
	}, [columns]);

	return fixedColumns;
}

export default useFixedColumns;
