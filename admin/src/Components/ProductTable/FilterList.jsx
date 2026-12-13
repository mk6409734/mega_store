import * as React from "react";
import Box from "@mui/material/Box";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";

/**
 * FilterList — category filter dropdown for the product table.
 *
 * Props:
 *  - categories: Array<{ _id, name, children[] }>  — categories list
 *  - value: string  — currently selected catName (empty = All)
 *  - onChange: (catName: string) => void  — called when selection changes
 *  - label: string  — label text (default: "Category")
 *  - placeholder: string  — placeholder / All option text (default: "All Categories")
 *  - disabled: boolean  — whether the dropdown is disabled
 */
export default function FilterList({
  categories = [],
  value = "",
  onChange,
  label = "Category",
  placeholder = "All Categories",
  disabled = false,
}) {
  const handleChange = (event) => {
    if (onChange) onChange(event.target.value);
  };

  const labelId = `filter-${label.toLowerCase().replace(/\s+/g, "-")}-label`;

  return (
    <Box sx={{ minWidth: 120, pl: 1 }}>
      <FormControl
        sx={{ m: 1, minWidth: 200 }}
        size="small"
        disabled={disabled}
      >
        <InputLabel id={labelId}>{placeholder}</InputLabel>
        <Select
          labelId={labelId}
          id={`${labelId}-select`}
          value={value}
          label={placeholder}
          onChange={handleChange}
        >
          {/* "All" resets the filter */}
          <MenuItem value="">
            <em>{placeholder}</em>
          </MenuItem>

          {categories.map((cat) => (
            <MenuItem key={cat._id} value={cat.name}>
              {cat.name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Box>
  );
}
