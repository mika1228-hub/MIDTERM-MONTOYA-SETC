import { useEffect, useMemo, useState } from 'react'
import {
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from '@tanstack/react-table'
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  FormControl,
  FormControlLabel,
  FormLabel,
  MenuItem,
  Paper,
  Radio,
  RadioGroup,
  Select,
  Stack,
  Switch,
  TextField,
  Typography,
} from '@mui/material'

const categories = ['Smartphone', 'Laptop', 'Wearable', 'Audio']
const roles = ['Engineer', 'Tester']

const starterGadgets = [
  { id: 1, gadgetName: 'Galaxy S25', category: 'Smartphone', manufacturer: 'Samsung', healthRating: 95, techBrand: 'Samsung', userRole: 'Engineer' },
  { id: 2, gadgetName: 'MacBook Air M4', category: 'Laptop', manufacturer: 'Apple', healthRating: 92, techBrand: 'Apple', userRole: 'Tester' },
  { id: 3, gadgetName: 'WH-1000XM6', category: 'Audio', manufacturer: 'Sony', healthRating: 88, techBrand: 'Sony', userRole: 'Engineer' },
  { id: 4, gadgetName: 'Galaxy Watch 8', category: 'Wearable', manufacturer: 'Samsung', healthRating: 84, techBrand: 'Samsung', userRole: 'Tester' },
  { id: 5, gadgetName: 'ThinkPad X1 Carbon', category: 'Laptop', manufacturer: 'Lenovo', healthRating: 78, techBrand: 'Lenovo', userRole: 'Engineer' },
  { id: 6, gadgetName: 'iPhone 16', category: 'Smartphone', manufacturer: 'Apple', healthRating: 97, techBrand: 'Apple', userRole: 'Tester' },
]

const emptyForm = { gadgetName: '', category: '', manufacturer: '', healthRating: '', techBrand: '', userRole: '' }

function App() {
  const [formData, setFormData] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [gadgets, setGadgets] = useState(starterGadgets)
  const [selectedGadget, setSelectedGadget] = useState(starterGadgets[0])
  const [activeGadget, setActiveGadget] = useState(starterGadgets[0])
  const [showHealthyOnly, setShowHealthyOnly] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    setActiveGadget(selectedGadget)
  }, [selectedGadget])

  const visibleGadgets = useMemo(
    () => showHealthyOnly ? gadgets.filter((g) => g.healthRating >= 80) : gadgets,
    [gadgets, showHealthyOnly]
  )

  const columns = useMemo(() => [
    { accessorKey: 'gadgetName', header: 'Gadget Name' },
    { accessorKey: 'category', header: 'Category' },
    { accessorKey: 'manufacturer', header: 'Manufacturer' },
    { accessorKey: 'healthRating', header: 'Health Rating' },
    { accessorKey: 'techBrand', header: 'Tech Brand' },
    { accessorKey: 'userRole', header: 'Role' },
  ], [])

  const table = useReactTable({
    data: visibleGadgets,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: 5 } },
  })

  const updateField = (field, value) => {
    setFormData((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: '' }))
    setSubmitted(false)
  }

  const validate = () => {
    const next = {}
    if (formData.gadgetName.trim().length < 3) next.gadgetName = 'Gadget name must be at least 3 characters.'
    if (!formData.category) next.category = 'Please select a category.'
    if (!formData.manufacturer.trim()) next.manufacturer = 'Manufacturer is required.'
    const rating = Number(formData.healthRating)
    if (!formData.healthRating || !Number.isInteger(rating) || rating < 1 || rating > 100) next.healthRating = 'Health rating must be a whole number from 1 to 100.'
    if (!formData.techBrand.trim()) next.techBrand = 'Tech brand name is required.'
    if (!formData.userRole) next.userRole = 'Please select Engineer or Tester.'
    return next
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return

    const newGadget = {
      id: Date.now(),
      gadgetName: formData.gadgetName.trim(),
      category: formData.category,
      manufacturer: formData.manufacturer.trim(),
      healthRating: Number(formData.healthRating),
      techBrand: formData.techBrand.trim(),
      userRole: formData.userRole,
    }
    setGadgets((current) => [...current, newGadget])
    setSelectedGadget(newGadget)
    setFormData(emptyForm)
    setSubmitted(true)
    table.setPageIndex(Math.floor((gadgets.length) / 5))
  }

  useEffect(() => {
    table.setPageIndex(0)
  }, [showHealthyOnly]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <Box className="app-shell">
      <Container maxWidth="xl" className="page-container">
        <Box className="hero">
          <Typography className="eyebrow">SET C • MIDTERM PROJECT</Typography>
          <Typography variant="h3" component="h1" className="hero-title">Tech Gadget &amp; Inventory Hub</Typography>
          <Typography className="hero-subtitle">Register, validate, inspect, and filter your technology inventory.</Typography>
        </Box>

        <Card className="section-card">
          <CardContent>
            <Typography variant="h5" className="section-title">Register Gadget</Typography>
            <Typography className="section-help">All fields are required. Health Rating must be between 1 and 100.</Typography>
            {submitted && <Alert severity="success" sx={{ mb: 2 }}>Gadget added successfully to the registry.</Alert>}
            <Box component="form" onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                <TextField label="Gadget Name" value={formData.gadgetName} onChange={(e) => updateField('gadgetName', e.target.value)} error={Boolean(errors.gadgetName)} helperText={errors.gadgetName || 'Minimum 3 characters'} fullWidth />
                <FormControl fullWidth error={Boolean(errors.category)}>
                  <FormLabel>Category</FormLabel>
                  <Select value={formData.category} onChange={(e) => updateField('category', e.target.value)} displayEmpty>
                    <MenuItem value=""><em>Select category</em></MenuItem>
                    {categories.map((category) => <MenuItem key={category} value={category}>{category}</MenuItem>)}
                  </Select>
                  {errors.category && <Typography className="field-error">{errors.category}</Typography>}
                </FormControl>
                <TextField label="Manufacturer" value={formData.manufacturer} onChange={(e) => updateField('manufacturer', e.target.value)} error={Boolean(errors.manufacturer)} helperText={errors.manufacturer} fullWidth />
                <TextField label="Health Rating" type="number" inputProps={{ min: 1, max: 100, step: 1 }} value={formData.healthRating} onChange={(e) => updateField('healthRating', e.target.value)} error={Boolean(errors.healthRating)} helperText={errors.healthRating || 'Enter 1–100'} fullWidth />
                <TextField label="Tech Brand Name" value={formData.techBrand} onChange={(e) => updateField('techBrand', e.target.value)} error={Boolean(errors.techBrand)} helperText={errors.techBrand} fullWidth />
                <FormControl error={Boolean(errors.userRole)}>
                  <FormLabel>User Role</FormLabel>
                  <RadioGroup row value={formData.userRole} onChange={(e) => updateField('userRole', e.target.value)}>
                    {roles.map((role) => <FormControlLabel key={role} value={role} control={<Radio />} label={role} />)}
                  </RadioGroup>
                  {errors.userRole && <Typography className="field-error">{errors.userRole}</Typography>}
                </FormControl>
              </div>
              <Button type="submit" variant="contained" size="large" className="primary-button">Add Gadget</Button>
            </Box>
          </CardContent>
        </Card>

        <Card className="section-card">
          <CardContent>
            <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', md: 'center' }} gap={2} sx={{ mb: 2 }}>
              <Box><Typography variant="h5" className="section-title">Gadget Registry</Typography><Typography className="section-help">Click any row to make it the active gadget.</Typography></Box>
              <FormControlLabel control={<Switch checked={showHealthyOnly} onChange={(e) => setShowHealthyOnly(e.target.checked)} />} label="Healthy gadgets only (80+)" />
            </Stack>
            <Paper className="table-wrap">
              <table className="registry-table">
                <thead><tr>{table.getHeaderGroups()[0].headers.map((header) => <th key={header.id}>{flexRender(header.column.columnDef.header, header.getContext())}</th>)}</tr></thead>
                <tbody>
                  {table.getRowModel().rows.length === 0 ? <tr><td colSpan={columns.length} className="empty-cell">No gadgets match the current filter.</td></tr> : table.getRowModel().rows.map((row) => (
                    <tr key={row.id} onClick={() => setSelectedGadget(row.original)} className={activeGadget?.id === row.original.id ? 'selected-row' : ''}>
                      {row.getVisibleCells().map((cell) => <td key={cell.id}>{cell.column.id === 'healthRating' ? <Chip size="small" label={cell.getValue()} className={Number(cell.getValue()) >= 80 ? 'healthy-chip' : 'warning-chip'} /> : flexRender(cell.column.columnDef.cell, cell.getContext())}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </Paper>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mt: 2 }}>
              <Typography variant="body2">Page {table.getState().pagination.pageIndex + 1} of {Math.max(1, table.getPageCount())} • {visibleGadgets.length} record(s)</Typography>
              <Stack direction="row" gap={1}><Button variant="outlined" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>Previous</Button><Button variant="contained" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>Next</Button></Stack>
            </Stack>
          </CardContent>
        </Card>

        <Card className="section-card profile-card">
          <CardContent>
            <Typography className="eyebrow">ACTIVE ITEM PROFILE</Typography>
            {activeGadget ? <Box className="profile-content">
              <Box><Typography variant="h4">{activeGadget.gadgetName}</Typography><Typography className="profile-category">{activeGadget.category} • {activeGadget.manufacturer}</Typography></Box>
              <Box className="profile-grid">
                <div><span>Health Rating</span><strong>{activeGadget.healthRating}/100</strong></div>
                <div><span>Tech Brand</span><strong>{activeGadget.techBrand}</strong></div>
                <div><span>User Role</span><Chip label={activeGadget.userRole} className="role-chip" /></div>
              </Box>
            </Box> : <Typography>No gadget selected. Click a table row to view details.</Typography>}
          </CardContent>
        </Card>

        <Typography className="footer-note">React + Vite • MUI • TanStack Table • useState • useEffect</Typography>
      </Container>
    </Box>
  )
}

export default App
