import React, { useRef, useMemo } from "react";
import { useSetAtom } from "jotai";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  type ColumnDef,
} from "@tanstack/react-table";
import { useVirtualizer } from "@tanstack/react-virtual";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Checkbox,
  IconButton,
  Typography,
  Box,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import type { Todo } from "../../types/todo";
import { useTodos } from "../../hooks/useTodos";
import { isDrawerOpenAtom, editingTodoAtom } from "../../store/uiAtoms";

export const TodoTable: React.FC = () => {
  const { todos, isLoading, toggleTodo, deleteTodo } = useTodos();
  const setIsDrawerOpen = useSetAtom(isDrawerOpenAtom);
  const setEditingTodo = useSetAtom(editingTodoAtom);

  const columns = useMemo<ColumnDef<Todo>[]>(
    () => [
      {
        id: "completed",
        header: "",
        accessorKey: "isCompleted",
        size: 50,
        cell: ({ row }) => (
          <Checkbox
            checked={row.original.isCompleted}
            onChange={() => toggleTodo(row.original.id)}
          />
        ),
      },
      {
        accessorKey: "title",
        header: "משימה",
        cell: ({ row }) => (
          <Typography
            sx={{
              textDecoration: row.original.isCompleted
                ? "line-through"
                : "none",
              color: row.original.isCompleted
                ? "text.secondary"
                : "text.primary",
            }}
          >
            {row.original.title}
          </Typography>
        ),
      },
      {
        accessorKey: "createdAt",
        header: "נוצר ב-",
        size: 150,
        cell: ({ getValue }) =>
          new Date(getValue<string>()).toLocaleDateString("he-IL"),
      },
      {
        id: "actions",
        header: "פעולות",
        size: 100,
        cell: ({ row }) => (
          <Box>
            <IconButton onClick={() => handleEdit(row.original)} size="small">
              <EditIcon fontSize="small" />
            </IconButton>
            <IconButton
              onClick={() => deleteTodo(row.original.id)}
              size="small"
              color="error"
            >
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Box>
        ),
      },
    ],
    [toggleTodo, deleteTodo],
  );

  const handleEdit = (todo: Todo) => {
    setEditingTodo(todo);
    setIsDrawerOpen(true);
  };

  const table = useReactTable({
    data: todos,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const { rows } = table.getRowModel();

  const tableContainerRef = useRef<HTMLDivElement>(null);

  const rowVirtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => tableContainerRef.current,
    estimateSize: () => 53,
    overscan: 2,
  });

  if (isLoading && todos.length === 0) {
    return <Typography p={3}>טוען משימות...</Typography>;
  }

  return (
    <TableContainer
      component={Paper}
      ref={tableContainerRef}
      sx={{
        height: "calc(100vh - 150px)",
        overflow: "auto",
        position: "relative",
      }}
    >
      <Table stickyHeader>
        <TableHead>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow
              key={headerGroup.id}
              sx={{ display: "flex", width: "100%" }}
            >
              {headerGroup.headers.map((header) => (
                <TableCell
                  key={header.id}
                  sx={{
                    backgroundColor: "background.paper",
                    display: "flex",
                    alignItems: "center",
                    flex: header.column.id === "title" ? 1 : "none",
                    width:
                      header.column.id === "title" ? "auto" : header.getSize(),
                  }}
                >
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext(),
                  )}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableHead>

        <TableBody
          sx={{
            display: "grid",
            position: "relative",
            height: `${rowVirtualizer.getTotalSize()}px`,
          }}
        >
          {rowVirtualizer.getVirtualItems().map((virtualRow) => {
            const row = rows[virtualRow.index];
            return (
              <TableRow
                key={row.id}
                data-index={virtualRow.index}
                ref={rowVirtualizer.measureElement}
                sx={{
                  display: "flex",
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  transform: `translateY(${virtualRow.start}px)`,
                }}
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell
                    key={cell.id}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      boxSizing: "border-box",
                      flex: cell.column.id === "title" ? 1 : "none",
                      width:
                        cell.column.id === "title"
                          ? "auto"
                          : cell.column.getSize(),
                    }}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
