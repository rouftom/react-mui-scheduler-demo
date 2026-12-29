import React, { useMemo, useRef, useState } from 'react'
import { addDays, format, getMonth, getYear, parse } from 'date-fns'
import {
  AppBar,
  Avatar,
  AvatarGroup,
  Box,
  Button,
  Chip,
  CssBaseline,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  FormControl,
  FormControlLabel,
  IconButton,
  InputLabel,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Paper,
  Select,
  Stack,
  Switch,
  ThemeProvider,
  Toolbar,
  Tooltip,
  Typography
} from '@mui/material'
import Brightness4Icon from '@mui/icons-material/Brightness4'
import Brightness7Icon from '@mui/icons-material/Brightness7'
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth'
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'
import DeleteSweepIcon from '@mui/icons-material/DeleteSweep'
import EditIcon from '@mui/icons-material/Edit'
import EventNoteIcon from '@mui/icons-material/EventNote'
import MoreVertIcon from '@mui/icons-material/MoreVert'
import Scheduler, { EventEditorDialog } from 'react-mui-scheduler'

import { buildTheme } from './theme'

/* Selector labels: the value passed to the library stays unchanged. */
const viewOptions = [
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' },
  { value: 'timeline', label: 'Timeline' },
  { value: 'agenda', label: 'Agenda' }
]

const weekStartOptions = [
  { value: 'mon', label: 'Monday' },
  { value: 'sun', label: 'Sunday' }
]

const transitionOptions = [
  { value: 'zoom', label: 'Zoom' },
  { value: 'fade', label: 'Fade' },
  { value: 'slide', label: 'Slide' }
]

const localeOptions = [
  { value: 'ar', label: 'العربية' },
  { value: 'de', label: 'Deutsch' },
  { value: 'en', label: 'English' },
  { value: 'es', label: 'Español' },
  { value: 'fr', label: 'Français' },
  { value: 'ja', label: '日本語' },
  { value: 'ko', label: '한국어' },
  { value: 'pt', label: 'Português (BR)' },
  { value: 'zh', label: '中文' }
]

/* Example events are aligned on the current month: they stay visible no matter
   when the demo is opened. */
const today = new Date()
const exampleDate = (offsetDays = 0) =>
  format(
    addDays(new Date(getYear(today), getMonth(today), 1), offsetDays),
    'yyyy-MM-dd'
  )

const palette = [
  '#f28f6a',
  '#099ce5',
  '#263686',
  '#16a34a',
  '#a78bfa',
  '#e11d48'
]

const people = {
  murphy: { name: 'Shaun Murphy', color: '#f28f6a' },
  brown: { name: 'Claire Brown', color: '#60a5fa' },
  diallo: { name: 'Aïssa Diallo', color: '#a78bfa' },
  hary: { name: 'Menlendez Hary', color: '#0ea5e9' },
  mayer: { name: 'Kristina Mayer', color: '#16a34a' },
  lee: { name: 'Min-jun Lee', color: '#db2777' }
}

const defaultEvents = [
  {
    id: 'event-1',
    label: 'Medical consultation',
    groupLabel: 'Dr Shaun Murphy',
    user: 'Dr Shaun Murphy',
    color: '#f28f6a',
    startHour: '04:00 AM',
    endHour: '05:00 AM',
    date: exampleDate(),
    createdAt: new Date(),
    createdBy: 'Kristina Mayer',
    description: 'Post-operative follow-up and prescription renewal.',
    attendees: [people.murphy, people.mayer]
  },
  {
    id: 'event-5',
    label: 'Wound dressing',
    groupLabel: 'Dr Claire Brown',
    user: 'Dr Claire Brown',
    color: '#7c3aed',
    startHour: '04:30 AM',
    endHour: '05:30 AM',
    date: exampleDate(),
    createdAt: new Date(),
    createdBy: 'Kristina Mayer',
    description: 'Overlaps the consultation: both boxes share the column.',
    attendees: [people.brown]
  },
  {
    id: 'event-2',
    label: 'Home visit',
    groupLabel: 'Dr Claire Brown',
    user: 'Dr Claire Brown',
    color: '#099ce5',
    startHour: '09:00 AM',
    endHour: '10:30 AM',
    date: exampleDate(1),
    createdAt: new Date(),
    createdBy: 'Kristina Mayer',
    description: 'Three-patient round, sampling equipment.',
    attendees: [people.brown, people.diallo, people.lee]
  },
  {
    id: 'event-3',
    label: 'Team meeting',
    groupLabel: 'Dr Menlendez Hary',
    user: 'Dr Menlendez Hary',
    color: '#263686',
    startHour: '01:00 PM',
    endHour: '02:00 PM',
    date: exampleDate(3),
    createdAt: new Date(),
    createdBy: 'Kristina Mayer',
    description: 'Weekly planning, on-call shifts and incident review.',
    attendees: [people.hary, people.mayer, people.brown, people.diallo]
  },
  {
    id: 'event-4',
    label: 'Prenatal consultation',
    groupLabel: 'Dr Shaun Murphy',
    user: 'Dr Shaun Murphy',
    color: '#f28f6a',
    startHour: '08:00 AM',
    endHour: '09:00 AM',
    date: exampleDate(13),
    createdAt: new Date(),
    createdBy: 'Kristina Mayer',
    description: 'Third trimester: monitoring and ultrasound.',
    attendees: [people.murphy, people.lee]
  }
]

const initials = name =>
  String(name || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(word => Array.from(word)[0])
    .join('')
    .toUpperCase()

/**
 * Demo events come from the month view (`Date`) or the v2 model
 * (`yyyy-MM-dd`): normalize before displaying or opening the editor.
 */
const parseTaskDate = value => {
  if (value instanceof Date && !Number.isNaN(value.getTime())) return value

  if (typeof value === 'string' && value) {
    const parsed = parse(value.slice(0, 10), 'yyyy-MM-dd', new Date())

    if (!Number.isNaN(parsed.getTime())) return parsed
  }

  return new Date()
}

const formatTaskDate = (value, locale) =>
  parseTaskDate(value).toLocaleDateString(locale, {
    weekday: 'long',
    day: 'numeric',
    month: 'long'
  })

/** Start date, times, then end date when the task spans multiple days. */
const formatTaskRange = (task, locale) => {
  if (!task) return ''

  const start = formatTaskDate(task.date, locale)
  const endDate = task.endDate ?? task.date
  const end = formatTaskDate(endDate, locale)

  if (
    format(parseTaskDate(endDate), 'yyyy-MM-dd') ===
    format(parseTaskDate(task.date), 'yyyy-MM-dd')
  ) {
    return `${start} · ${task.startHour} – ${task.endHour}`
  }

  return `${start} ${task.startHour} → ${end} ${task.endHour}`
}

export default function App() {
  const [mode, setMode] = useState('light')
  const [locale, setLocale] = useState('en')
  const [legacyStyle, setLegacyStyle] = useState(false)
  const [viewMode, setViewMode] = useState('month')
  const [weekStart, setWeekStart] = useState('mon')
  const [transition, setTransition] = useState('zoom')
  const [options, setOptions] = useState({
    transitionMode: 'zoom',
    startWeekOn: 'mon',
    defaultMode: 'month'
  })
  const [events, setEvents] = useState(defaultEvents)
  const [selectedId, setSelectedId] = useState(null)
  const [dialogId, setDialogId] = useState(null)
  // `null` = closed; `{ task }` = editing; `{ task: null, defaultDate }` or
  // `{ task: null, range }` = creating.
  const [editor, setEditor] = useState(null)
  const [leftOpen, setLeftOpen] = useState(true)
  const [rightOpen, setRightOpen] = useState(true)
  const [menu, setMenu] = useState(null)
  const [log, setLog] = useState(['Click a task to open its menu.'])
  const pointer = useRef({ x: 0, y: 0 })

  const theme = useMemo(() => buildTheme(mode), [mode])
  const selected = events.find(event => event.id === selectedId) ?? null
  const dialogTask = events.find(event => event.id === dialogId) ?? null

  const pushLog = message =>
    setLog(current => [message, ...current].slice(0, 8))

  const updateOptions = patch => {
    setOptions(current => ({ ...current, ...patch }))
  }

  const handleEventsChange = item => {
    setEvents(current =>
      current.map(event => (event.id === item?.id ? item : event))
    )
    pushLog(`"${item?.label}" updated`)
  }

  const openMenu = (task, event) => {
    setSelectedId(task?.id ?? null)
    setMenu({
      task,
      x: event?.clientX ?? pointer.current.x,
      y: event?.clientY ?? pointer.current.y
    })
  }

  const deleteTask = task => {
    if (!task) return

    setEvents(current => current.filter(event => event.id !== task.id))
    setSelectedId(null)
    setMenu(null)
    setDialogId(null)
    pushLog(`"${task.label}" deleted`)
  }

  const duplicateTask = task => {
    if (!task) return

    const copy = {
      ...task,
      id: `task-${Date.now()}`,
      label: `${task.label} (copie)`,
      date: format(addDays(parseTaskDate(task.date), 1), 'yyyy-MM-dd'),
      endDate: task.endDate
        ? format(addDays(parseTaskDate(task.endDate), 1), 'yyyy-MM-dd')
        : undefined,
      createdAt: new Date()
    }

    setEvents(current => [...current, copy])
    setSelectedId(copy.id)
    setMenu(null)
    setDialogId(null)
    pushLog(`"${task.label}" duplicated`)
  }

  const submitEditor = draft => {
    if (!editor) return

    // The editor also returns parsed `start`/`end` values; the v2 model keeps
    // `date`, `startHour` and `endHour`.
    const { start, end, ...patch } = draft

    if (editor.task) {
      setEvents(current =>
        current.map(event =>
          event.id === editor.task.id ? { ...event, ...patch } : event
        )
      )
      pushLog(`"${draft.label}" updated`)
    } else {
      const created = {
        ...patch,
        id: `task-${Date.now()}`,
        color: palette[events.length % palette.length],
        createdAt: new Date(),
        createdBy: 'Demo',
        attendees: []
      }

      setEvents(current => [...current, created])
      setSelectedId(created.id)
      pushLog(`"${draft.label}" created`)
    }

    setEditor(null)
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          height: '100dvh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          bgcolor: 'background.default'
        }}
      >
        <AppBar position="static" color="default" elevation={0}>
          <Toolbar variant="dense" sx={{ gap: 1 }}>
            <CalendarMonthIcon fontSize="small" color="primary" />
            <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
              react-mui-scheduler
            </Typography>
            <Typography variant="caption" color="text.secondary">
              MUI v9 · dense components · light/dark
            </Typography>

            <Box sx={{ flexGrow: 1 }} />

            <Button
              size="small"
              variant="contained"
              startIcon={<EventNoteIcon fontSize="small" />}
              onClick={() => setEditor({ task: null, defaultDate: new Date() })}
            >
              New task
            </Button>
            <Tooltip
              title={mode === 'dark' ? 'Switch to light' : 'Switch to dark'}
            >
              <IconButton
                size="small"
                color="inherit"
                onClick={() =>
                  setMode(current => (current === 'dark' ? 'light' : 'dark'))
                }
              >
                {mode === 'dark' ? (
                  <Brightness7Icon fontSize="small" />
                ) : (
                  <Brightness4Icon fontSize="small" />
                )}
              </IconButton>
            </Tooltip>
            <Tooltip
              title={leftOpen ? 'Hide options' : 'Show options'}
            >
              <IconButton
                size="small"
                color="inherit"
                aria-label={
                  leftOpen ? 'Hide options' : 'Show options'
                }
                aria-pressed={leftOpen}
                onClick={() => setLeftOpen(current => !current)}
              >
                {leftOpen ? (
                  <ChevronLeftIcon fontSize="small" />
                ) : (
                  <ChevronRightIcon fontSize="small" />
                )}
              </IconButton>
            </Tooltip>
            <Tooltip
              title={rightOpen ? 'Hide details' : 'Show details'}
            >
              <IconButton
                size="small"
                color="inherit"
                aria-label={
                  rightOpen ? 'Hide details' : 'Show details'
                }
                aria-pressed={rightOpen}
                onClick={() => setRightOpen(current => !current)}
              >
                {rightOpen ? (
                  <ChevronRightIcon fontSize="small" />
                ) : (
                  <ChevronLeftIcon fontSize="small" />
                )}
              </IconButton>
            </Tooltip>
          </Toolbar>
          <Divider />
        </AppBar>

        <Box sx={{ display: 'flex', flex: 1, minHeight: 0 }}>
          <Box
            component="aside"
            aria-hidden={!leftOpen}
            inert={!leftOpen}
            sx={{
              width: leftOpen ? 240 : 0,
              flexShrink: 0,
              borderRight: leftOpen ? 1 : 0,
              borderColor: 'divider',
              bgcolor: 'background.paper',
              overflow: 'hidden',
              transition: 'width 200ms ease'
            }}
          >
            <Box sx={{ width: 240, height: '100%', overflowY: 'auto', p: 2 }}>
              <Typography variant="overline" color="text.secondary">
                Display
              </Typography>
              <Stack spacing={1.5} sx={{ mt: 1 }}>
                <FormControl fullWidth size="small">
                  <InputLabel id="mode-select">View</InputLabel>
                  <Select
                    labelId="mode-select"
                    label="View"
                    value={viewMode}
                    onChange={event => {
                      setViewMode(event.target.value)
                      updateOptions({ defaultMode: event.target.value })
                    }}
                  >
                    {viewOptions.map(option => (
                      <MenuItem key={option.value} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <FormControl fullWidth size="small">
                  <InputLabel id="week-start-select">
                    Start of week
                  </InputLabel>
                  <Select
                    labelId="week-start-select"
                    label="Start of week"
                    value={weekStart}
                    onChange={event => {
                      setWeekStart(event.target.value)
                      updateOptions({ startWeekOn: event.target.value })
                    }}
                  >
                    {weekStartOptions.map(option => (
                      <MenuItem key={option.value} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <FormControl fullWidth size="small">
                  <InputLabel id="transition-select">Transition</InputLabel>
                  <Select
                    labelId="transition-select"
                    label="Transition"
                    value={transition}
                    onChange={event => {
                      setTransition(event.target.value)
                      updateOptions({ transitionMode: event.target.value })
                    }}
                  >
                    {transitionOptions.map(option => (
                      <MenuItem key={option.value} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <FormControl fullWidth size="small">
                  <InputLabel id="locale-select">Language</InputLabel>
                  <Select
                    labelId="locale-select"
                    label="Language"
                    value={locale}
                    onChange={event => setLocale(event.target.value)}
                  >
                    {localeOptions.map(option => (
                      <MenuItem key={option.value} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <FormControlLabel
                  control={
                    <Switch
                      size="small"
                      checked={legacyStyle}
                      onChange={event => setLegacyStyle(event.target.checked)}
                    />
                  }
                  label={<Typography variant="body2">legacyStyle</Typography>}
                />
              </Stack>
            </Box>
          </Box>

          <Box
            component="main"
            sx={{ flex: 1, minWidth: 0, overflowY: 'auto', p: 2 }}
            onPointerDown={event => {
              pointer.current = { x: event.clientX, y: event.clientY }
            }}
          >
            <Scheduler
              locale={locale}
              events={events}
              legacyStyle={legacyStyle}
              options={options}
              AlertProps={{
                open: false,
                color: 'info',
                severity: 'info',
                message: '',
                showActionButton: false,
                showNotification: false
              }}
              toolbarProps={{
                showSearchBar: true,
                showSwitchModeButtons: true,
                showDatePicker: true,
                showOptions: true
              }}
              onEventsChange={handleEventsChange}
              onTaskClick={(event, task) => {
                if (!task) return

                setSelectedId(task.id)
                openMenu(task, event)
              }}
              onCellClick={(event, row, day) => {
                // Une cellule reste cliquable quand elle contient deja des
                // taches : le clic sur une tache ne remonte plus ici.
                if (day?.date) {
                  setEditor({ task: null, defaultDate: day.date })
                }
              }}
              onSlotClick={(start, end) =>
                setEditor({ task: null, range: { start, end } })
              }
              onRangeSelect={(start, end) => {
                setEditor({ task: null, range: { start, end } })
                pushLog(
                  `Range ${start.toISOString().slice(0, 16)} -> ${end
                    .toISOString()
                    .slice(0, 16)}`
                )
              }}
              onDayClick={date =>
                pushLog(`Selected day ${date.toISOString().slice(0, 10)}`)
              }
              onShowMore={(date, hidden) =>
                pushLog(
                  `${hidden.length} more event(s) on ${date
                    .toISOString()
                    .slice(0, 10)}`
                )
              }
              onTaskDelete={deleteTask}
              onTaskDoubleClick={(event, task) => {
                if (task) setEditor({ task })
              }}
              onModeChange={(nextMode, previousMode) => {
                pushLog(`View ${previousMode} -> ${nextMode}`)
              }}
              onDateChange={(date, previousDate) => {
                pushLog(
                  `Date ${previousDate.toISOString().slice(0, 10)} -> ${date
                    .toISOString()
                    .slice(0, 10)}`
                )
              }}
            />
          </Box>

          <Box
            component="aside"
            aria-hidden={!rightOpen}
            inert={!rightOpen}
            sx={{
              width: rightOpen ? 340 : 0,
              flexShrink: 0,
              borderLeft: rightOpen ? 1 : 0,
              borderColor: 'divider',
              bgcolor: 'background.paper',
              overflow: 'hidden',
              transition: 'width 200ms ease'
            }}
          >
            <Box sx={{ width: 340, height: '100%', overflowY: 'auto', p: 2 }}>
              <Typography variant="overline" color="text.secondary">
                Selected task
              </Typography>

              {selected ? (
                <Paper variant="outlined" sx={{ p: 1.5, mt: 1 }}>
                  <Stack
                    direction="row"
                    spacing={1}
                    sx={{ alignItems: 'flex-start' }}
                  >
                    <Box
                      sx={{
                        width: 8,
                        height: 40,
                        borderRadius: 1,
                        flexShrink: 0,
                        bgcolor: selected.color || 'primary.main'
                      }}
                    />
                    <Box sx={{ minWidth: 0, flex: 1 }}>
                      <Typography variant="subtitle2" noWrap>
                        {selected.label}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {formatTaskRange(
                          selected,
                          locale === 'fr' ? 'fr-FR' : locale
                        )}
                      </Typography>
                    </Box>
                    <IconButton
                      size="small"
                      aria-label="Task actions"
                      onClick={event => openMenu(selected, event)}
                    >
                      <MoreVertIcon fontSize="small" />
                    </IconButton>
                  </Stack>

                  {selected.description ? (
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mt: 1 }}
                    >
                      {selected.description}
                    </Typography>
                  ) : null}

                  <Stack
                    direction="row"
                    spacing={1}
                    sx={{
                      mt: 1,
                      alignItems: 'center',
                      justifyContent: 'space-between'
                    }}
                  >
                    <Typography variant="caption" color="text.secondary">
                      Participants
                    </Typography>
                    {selected.attendees?.length ? (
                      <AvatarGroup
                        max={4}
                        sx={{
                          '& .MuiAvatar-root': {
                            width: 22,
                            height: 22,
                            fontSize: 10
                          }
                        }}
                      >
                        {selected.attendees.map((attendee, index) => (
                          <Tooltip
                            key={`${attendee.name}-${index}`}
                            title={attendee.name}
                          >
                            <Avatar
                              alt={attendee.name}
                              sx={{ bgcolor: attendee.color }}
                            >
                              {initials(attendee.name)}
                            </Avatar>
                          </Tooltip>
                        ))}
                      </AvatarGroup>
                    ) : (
                      <Typography variant="caption" color="text.secondary">
                        None
                      </Typography>
                    )}
                  </Stack>

                  <Stack direction="row" spacing={1} sx={{ mt: 1.5 }}>
                    <Button
                      size="small"
                      variant="outlined"
                      startIcon={<EditIcon fontSize="small" />}
                      onClick={() => setEditor({ task: selected })}
                    >
                      Edit
                    </Button>
                    <Button
                      size="small"
                      color="error"
                      variant="outlined"
                      startIcon={<DeleteSweepIcon fontSize="small" />}
                      onClick={() => deleteTask(selected)}
                    >
                      Delete
                    </Button>
                  </Stack>
                </Paper>
              ) : (
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 1 }}
                >
                  Click a task: its menu opens at the pointer and its details
                  appear here.
                </Typography>
              )}

              <Divider sx={{ my: 2 }} />

              <Typography variant="overline" color="text.secondary">
                Log
              </Typography>
              <Stack spacing={0.5} sx={{ mt: 1 }} aria-live="polite">
                {log.map((entry, index) => (
                  <Typography
                    key={`${entry}-${index}`}
                    variant="caption"
                    sx={{
                      px: 1,
                      py: 0.5,
                      borderRadius: 1,
                      bgcolor: 'action.hover'
                    }}
                  >
                    {entry}
                  </Typography>
                ))}
              </Stack>
            </Box>
          </Box>
        </Box>

        <Menu
          open={Boolean(menu)}
          onClose={() => setMenu(null)}
          anchorReference="anchorPosition"
          anchorPosition={menu ? { top: menu.y, left: menu.x } : undefined}
          slotProps={{ list: { dense: true } }}
        >
          <MenuItem
            onClick={() => {
              setDialogId(menu.task.id)
              setMenu(null)
            }}
          >
            <ListItemIcon>
              <EventNoteIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>View details</ListItemText>
          </MenuItem>
          <MenuItem
            onClick={() => {
              const task = menu.task

              setMenu(null)
              setEditor({ task })
            }}
          >
            <ListItemIcon>
              <EditIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Edit</ListItemText>
          </MenuItem>
          <MenuItem onClick={() => duplicateTask(menu.task)}>
            <ListItemIcon>
              <EventNoteIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Duplicate</ListItemText>
          </MenuItem>
          <Divider />
          <MenuItem
            onClick={() => deleteTask(menu.task)}
            sx={{ color: 'error.main' }}
          >
            <ListItemIcon>
              <DeleteSweepIcon fontSize="small" color="error" />
            </ListItemIcon>
            <ListItemText>Delete</ListItemText>
          </MenuItem>
        </Menu>

        <Dialog
          open={Boolean(dialogTask)}
          onClose={() => setDialogId(null)}
          fullWidth
          maxWidth="xs"
        >
          <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box
              sx={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                bgcolor: dialogTask?.color || 'primary.main'
              }}
            />
            {dialogTask?.label}
          </DialogTitle>
          <DialogContent dividers>
            <Stack spacing={1}>
              <Typography variant="body2" color="text.secondary">
                {formatTaskRange(
                  dialogTask,
                  locale === 'fr' ? 'fr-FR' : locale
                )}
              </Typography>
              {dialogTask?.description ? (
                <Typography variant="body2">
                  {dialogTask.description}
                </Typography>
              ) : null}
              <Typography variant="caption" color="text.secondary">
                Group: {dialogTask?.groupLabel ?? 'Unassigned'}
              </Typography>
              {dialogTask?.attendees?.length ? (
                <AvatarGroup
                  max={6}
                  sx={{
                    '& .MuiAvatar-root': { width: 26, height: 26, fontSize: 11 }
                  }}
                >
                  {dialogTask.attendees.map((attendee, index) => (
                    <Tooltip
                      key={`${attendee.name}-${index}`}
                      title={attendee.name}
                    >
                      <Avatar
                        alt={attendee.name}
                        sx={{ bgcolor: attendee.color }}
                      >
                        {initials(attendee.name)}
                      </Avatar>
                    </Tooltip>
                  ))}
                </AvatarGroup>
              ) : null}
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button
              color="error"
              onClick={() => {
                const task = dialogTask
                setDialogId(null)
                deleteTask(task)
              }}
            >
              Delete
            </Button>
            <Button
              onClick={() => {
                const task = dialogTask

                setDialogId(null)
                setEditor({ task })
              }}
            >
              Edit
            </Button>
            <Button variant="contained" onClick={() => setDialogId(null)}>
              Close
            </Button>
          </DialogActions>
        </Dialog>

        <EventEditorDialog
          open={Boolean(editor)}
          event={editor?.task ?? null}
          defaultDate={editor?.defaultDate}
          defaultRange={editor?.range ?? null}
          locale={locale}
          onClose={() => setEditor(null)}
          onSubmit={submitEditor}
          onDelete={
            editor?.task
              ? task => {
                  deleteTask(task)
                  setEditor(null)
                }
              : undefined
          }
        />
      </Box>
    </ThemeProvider>
  )
}
