# react-window — All 4 Components Demo

A production-style demo showing all 4 react-window components with real data.

## Components Covered

| Component | Use Case | itemSize |
|---|---|---|
| `FixedSizeList` | Product list, user list | Number (e.g. 50) |
| `VariableSizeList` | Chat, comments, feeds | Function (index) => height |
| `FixedSizeGrid` | Image gallery, calendar | Number × Number |
| `VariableSizeGrid` | Spreadsheet, dashboard | Function × Function |

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Key Concepts

### FixedSizeList
```jsx
<FixedSizeList height={400} itemCount={10000} itemSize={50} width="100%">
  {({ index, style }) => <div style={style}>Item {index}</div>}
</FixedSizeList>
```

### VariableSizeList
```jsx
const getItemSize = (index) => heights[index]

<VariableSizeList height={400} itemCount={5000} itemSize={getItemSize} width="100%">
  {({ index, style }) => <div style={style}>Item {index}</div>}
</VariableSizeList>
```

### FixedSizeGrid
```jsx
<FixedSizeGrid columnCount={20} columnWidth={110} rowCount={1000} rowHeight={72} height={400} width={800}>
  {({ rowIndex, columnIndex, style }) => (
    <div style={style}>R{rowIndex} C{columnIndex}</div>
  )}
</FixedSizeGrid>
```

### VariableSizeGrid
```jsx
const getColWidth = (i) => colWidths[i]
const getRowHeight = (i) => i % 5 === 0 ? 80 : 54

<VariableSizeGrid
  columnCount={20} columnWidth={getColWidth}
  rowCount={500} rowHeight={getRowHeight}
  height={400} width={800}
>
  {({ rowIndex, columnIndex, style }) => <div style={style}>...</div>}
</VariableSizeGrid>
```

## Interview Answer

> "react-window has 4 components. FixedSizeList and VariableSizeList for 1D vertical/horizontal scrolling.
> FixedSizeGrid and VariableSizeGrid for 2D scrolling where both rows and columns scroll.
> Fixed variants take a number for size. Variable variants take a function that receives the index and returns the size.
> In most production apps, FixedSizeList is enough. Grids are for spreadsheet-style UIs."
