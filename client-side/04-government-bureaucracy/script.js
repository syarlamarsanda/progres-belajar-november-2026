const canvas = document.getElementById('board')
const ctx = canvas.getContext('2d')

const state = {
    nodes: [],
    edges: [],
    selectedId: null,
    camera: { x: 0, y: 0, zoom: 1 },
    drag: null,
    mode: null,
    modeFrom: null,
    pendingEdge: null,
    route: null,
    wave: null,
}

const nodeForm = document.getElementById('nodeForm')
const nodeName = document.getElementById('nodeName')
const nodeRole = document.getElementById('nodeRole')
const edgeForm = document.getElementById('edgeForm')
const edgeWeight = document.getElementById('edgeWeight')
const message = document.getElementById('message')
const info = document.getElementById('info')
const btnSave = document.getElementById('btnSave')
const btnFind = document.getElementById('btnFind')
const btnStep = document.getElementById('btnStep')
const btnConnect = document.getElementById('btnConnect')
const btnToggle = document.getElementById('btnToggle')
const btnDelete = document.getElementById('btnDelete')
const btnClear = document.getElementById('btnClear')

const NODE_RADIUS = 28
const STORAGE_KEY = 'bureaucracy_graph'
const REJECTED = 'Application Rejected: No Valid Bureaucracy Route (0 valid paths)'

const BADGE = {
    standard: '',
    key: 'KEY',
    locked: 'LOCKED',
    counter: 'COUNTER',
}

let pendingPoint = null
let lastTap = { time: 0, x: 0, y: 0 }
let messageTimer = null

function resize() {
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
    render()
}

function screenToWorld(sx, sy) {
    return {
        x: (sx - state.camera.x) / state.camera.zoom,
        y: (sy - state.camera.y) / state.camera.zoom,
    }
}

function saveGraph() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
        nodes: state.nodes,
        edges: state.edges,
    }))
}

function loadGraph() {
    try {
        const data = JSON.parse(localStorage.getItem(STORAGE_KEY))

        if (data && Array.isArray(data.nodes) && Array.isArray(data.edges)) {
            state.nodes = data.nodes
            state.edges = data.edges
        }
    } catch {
        state.nodes = []
        state.edges = []
    }
}

function saveImage() {
    const link = document.createElement('a')
    link.download = 'result.png'
    link.href = canvas.toDataURL('image/png')
    link.click()
}

function showMessage(text, stay = false) {
    clearTimeout(messageTimer)
    message.textContent = text
    message.hidden = false

    if (!stay) {
        messageTimer = setTimeout(() => {
            message.hidden = true
        }, 3000)
    }
}

function hideMessage() {
    clearTimeout(messageTimer)
    message.hidden = true
}

function escapeHtml(text) {
    const div = document.createElement('div')
    div.textContent = text
    return div.innerHTML
}

function getNode(id) {
    return state.nodes.find((node) => node.id === id)
}

function pairKey(a, b) {
    return a < b ? a + '-' + b : b + '-' + a
}

function getNeighbors(id) {
    const result = []

    for (const edge of state.edges) {
        if (edge.from === id) {
            result.push(edge.to)
        }

        if (edge.to === id) {
            result.push(edge.from)
        }
    }

    return result
}

function findNodeAt(point) {
    for (let i = state.nodes.length - 1; i >= 0; i--) {
        const node = state.nodes[i]

        if (Math.hypot(point.x - node.x, point.y - node.y) <= NODE_RADIUS) {
            return node
        }
    }

    return null
}

function updateButtons() {
    const noSelection = state.selectedId === null

    btnConnect.disabled = noSelection
    btnToggle.disabled = noSelection
    btnDelete.disabled = noSelection
}

function selectNode(id) {
    state.selectedId = id
    updateButtons()
    updateInfo()
    render()
}

function bfsDistances(startId) {
    const start = getNode(startId)
    const distance = new Map()

    if (!start || start.closed) {
        return distance
    }

    const queue = [startId]
    let head = 0

    distance.set(startId, 0)

    while (head < queue.length) {
        const current = queue[head]
        head++

        for (const next of getNeighbors(current)) {
            const node = getNode(next)

            if (!node || node.closed || distance.has(next)) {
                continue
            }

            distance.set(next, distance.get(current) + 1)
            queue.push(next)
        }
    }

    return distance
}

function findPath(startId, targetId) {
    const start = getNode(startId)
    const target = getNode(targetId)

    if (!start || !target || start.closed || target.closed) {
        return null
    }

    const stateKey = (id, stamp) => id + '|' + (stamp ? 1 : 0)
    const startStamp = start.role === 'key'
    const queue = [{ id: startId, stamp: startStamp }]
    const visited = new Set([stateKey(startId, startStamp)])
    const parent = new Map()
    let head = 0

    while (head < queue.length) {
        const current = queue[head]
        head++

        if (current.id === targetId) {
            const path = []
            let key = stateKey(current.id, current.stamp)

            while (key) {
                path.unshift(Number(key.split('|')[0]))
                key = parent.get(key)
            }

            return path
        }

        for (const next of getNeighbors(current.id)) {
            const node = getNode(next)

            if (!node || node.closed) {
                continue
            }

            if (node.role === 'locked' && !current.stamp) {
                continue
            }

            const stamp = current.stamp || node.role === 'key'
            const key = stateKey(next, stamp)

            if (visited.has(key)) {
                continue
            }

            visited.add(key)
            parent.set(key, stateKey(current.id, current.stamp))
            queue.push({ id: next, stamp })
        }
    }

    return null
}

function findNearestCounter(citizenId) {
    const citizen = getNode(citizenId)

    if (!citizen || citizen.closed) {
        return null
    }

    const queue = []
    const visited = new Set()
    const parent = new Map()
    let head = 0

    for (const node of state.nodes) {
        if (node.role === 'counter' && !node.closed) {
            queue.push(node.id)
            visited.add(node.id)
        }
    }

    while (head < queue.length) {
        const current = queue[head]
        head++

        if (current === citizenId) {
            const path = [current]
            let id = current

            while (parent.has(id)) {
                id = parent.get(id)
                path.push(id)
            }

            return path
        }

        for (const next of getNeighbors(current)) {
            const node = getNode(next)

            if (!node || node.closed || visited.has(next)) {
                continue
            }

            visited.add(next)
            parent.set(next, current)
            queue.push(next)
        }
    }

    return null
}

function setRoute(type, fromId, toId, path) {
    const edges = new Set()

    for (let i = 0; i < path.length - 1; i++) {
        edges.add(pairKey(path[i], path[i + 1]))
    }

    state.route = {
        type,
        fromId,
        toId,
        path,
        nodes: new Set(path),
        edges,
    }
}

function runFindPath(fromId, toId) {
    state.wave = null
    const path = findPath(fromId, toId)

    if (!path) {
        state.route = null
        showMessage(REJECTED)
    } else {
        setRoute('path', fromId, toId, path)
        hideMessage()
    }

    updateInfo()
    render()
}

function runNearest(citizenId) {
    if (citizenId === null) {
        showMessage('Select a citizen desk first')
        return
    }

    state.wave = null
    const path = findNearestCounter(citizenId)

    if (!path) {
        state.route = null
        showMessage(REJECTED)
    } else {
        setRoute('nearest', citizenId, path[path.length - 1], path)
        hideMessage()
    }

    updateInfo()
    render()
}

function refreshRoute() {
    if (!state.route) {
        return
    }

    const { type, fromId, toId } = state.route

    if (!getNode(fromId) || (type === 'path' && !getNode(toId))) {
        state.route = null
        updateInfo()
        render()
        return
    }

    if (type === 'path') {
        runFindPath(fromId, toId)
    } else {
        runNearest(fromId)
    }
}

function stepBfs() {
    if (state.selectedId === null) {
        showMessage('Select a starting desk first')
        return
    }

    const start = getNode(state.selectedId)

    if (start.closed) {
        showMessage(REJECTED)
        return
    }

    const finished = state.wave && state.wave.step >= state.wave.layers.length - 1

    if (!state.wave || state.wave.sourceId !== start.id || finished) {
        const distance = bfsDistances(start.id)
        const layers = []

        for (const [id, d] of distance) {
            if (!layers[d]) {
                layers[d] = []
            }

            layers[d].push(id)
        }

        state.route = null
        state.wave = { sourceId: start.id, distance, layers, step: 0 }
    } else {
        state.wave.step++
    }

    const wave = state.wave
    const frontier = wave.layers[wave.step].map((id) => getNode(id).name)

    showMessage('Depth d = ' + wave.step + ' | Frontier: ' + frontier.join(', '), true)
    updateInfo()
    render()
}

function waveStatus(id) {
    const wave = state.wave

    if (!wave || !wave.distance.has(id)) {
        return null
    }

    const d = wave.distance.get(id)

    if (d === wave.step) {
        return 'frontier'
    }

    if (d < wave.step) {
        return 'visited'
    }

    return null
}

function updateInfo() {
    const parts = []
    const selected = getNode(state.selectedId)

    if (selected) {
        const distance = bfsDistances(selected.id)
        let one = 0
        let two = 0
        let more = 0

        for (const d of distance.values()) {
            if (d === 1) {
                one++
            } else if (d === 2) {
                two++
            } else if (d >= 3) {
                more++
            }
        }

        parts.push(
            '<strong>' + escapeHtml(selected.name) + '</strong> (' + (selected.closed ? 'Closed' : 'Open') + ')<br>' +
            'Reachability: 1 desk: ' + one + ' | 2 desks: ' + two + ' | 3+ desks: ' + more + '<br>' +
            '<button type="button" id="btnNearest">Find Nearest Counter (N)</button>'
        )
    }

    if (state.route) {
        const names = state.route.path.map((id) => escapeHtml(getNode(id).name))
        const title = state.route.type === 'path' ? 'Permit Route' : 'Nearest Open Counter'

        parts.push(
            '<strong>' + title + '</strong><br>' +
            names.join(' -&gt; ') + '<br>' +
            'Total Desk Transfers: ' + (state.route.path.length - 1)
        )
    }

    if (state.wave) {
        const visited = state.wave.layers.slice(0, state.wave.step).flat().length

        parts.push(
            '<strong>Step BFS</strong><br>' +
            'Depth d = ' + state.wave.step + ' of ' + (state.wave.layers.length - 1) + '<br>' +
            'Frontier: ' + state.wave.layers[state.wave.step].length + ' | Visited: ' + visited
        )
    }

    info.innerHTML = parts.join('<hr>')
    info.hidden = parts.length === 0
}

function drawGrid() {
    const size = 40
    const start = screenToWorld(0, 0)
    const end = screenToWorld(canvas.width, canvas.height)
    const startX = Math.floor(start.x / size) * size
    const startY = Math.floor(start.y / size) * size

    ctx.strokeStyle = '#e2e8f0'
    ctx.lineWidth = 1 / state.camera.zoom
    ctx.beginPath()

    for (let x = startX; x < end.x; x += size) {
        ctx.moveTo(x, start.y)
        ctx.lineTo(x, end.y)
    }

    for (let y = startY; y < end.y; y += size) {
        ctx.moveTo(start.x, y)
        ctx.lineTo(end.x, y)
    }

    ctx.stroke()
}

function drawEdges() {
    for (const edge of state.edges) {
        const a = getNode(edge.from)
        const b = getNode(edge.to)

        if (!a || !b) {
            continue
        }

        const inactive = a.closed || b.closed
        const onRoute = state.route && state.route.edges.has(pairKey(a.id, b.id))

        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
        ctx.lineWidth = onRoute ? 4 : 2
        ctx.strokeStyle = '#000'

        if (inactive) {
            ctx.strokeStyle = '#9ca3af'
        }

        if (onRoute) {
            ctx.strokeStyle = '#16a34a'
        }

        ctx.setLineDash(inactive ? [6, 4] : [])
        ctx.stroke()
        ctx.setLineDash([])

        const length = Math.hypot(b.x - a.x, b.y - a.y) || 1
        const offsetX = -(b.y - a.y) / length * 12
        const offsetY = (b.x - a.x) / length * 12

        ctx.fillStyle = '#000'
        ctx.font = '12px Arial'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText(edge.weight, (a.x + b.x) / 2 + offsetX, (a.y + b.y) / 2 + offsetY)
    }
}

function drawNodes() {
    for (const node of state.nodes) {
        const selected = node.id === state.selectedId
        const onRoute = state.route && state.route.nodes.has(node.id)
        const wave = waveStatus(node.id)
        let fill = '#fff'
        let border = '#000'

        if (onRoute) {
            fill = '#bbf7d0'
            border = '#16a34a'
        }

        if (wave === 'visited') {
            fill = '#bfdbfe'
        }

        if (wave === 'frontier') {
            fill = '#fde68a'
        }

        if (node.closed) {
            fill = '#9ca3af'
            border = '#dc2626'
        }

        if (selected) {
            border = '#2563eb'
        }

        ctx.beginPath()
        ctx.arc(node.x, node.y, NODE_RADIUS, 0, Math.PI * 2)
        ctx.fillStyle = fill
        ctx.fill()
        ctx.lineWidth = onRoute ? 4 : 2
        ctx.strokeStyle = border
        ctx.setLineDash(node.closed ? [6, 4] : [])
        ctx.stroke()
        ctx.setLineDash([])

        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillStyle = selected ? '#2563eb' : '#000'

        if (BADGE[node.role]) {
            ctx.font = 'bold 10px Arial'
            ctx.fillText(BADGE[node.role], node.x, node.y)
        }

        ctx.font = '13px Arial'
        ctx.fillText(node.name, node.x, node.y + NODE_RADIUS + 14)

        if (node.closed) {
            ctx.fillStyle = '#dc2626'
            ctx.font = 'bold 11px Arial'
            ctx.fillText('CLOSED', node.x, node.y - NODE_RADIUS - 10)
        }

        if (wave) {
            ctx.fillStyle = '#000'
            ctx.font = 'bold 12px Arial'
            ctx.textAlign = 'left'
            ctx.fillText('d=' + state.wave.distance.get(node.id), node.x + NODE_RADIUS, node.y - NODE_RADIUS)
        }
    }
}

function render() {
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.fillStyle = '#fff'
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    ctx.setTransform(state.camera.zoom, 0, 0, state.camera.zoom, state.camera.x, state.camera.y)
    drawGrid()
    drawEdges()
    drawNodes()
}

function openNodeForm(sx, sy) {
    pendingPoint = screenToWorld(sx, sy)
    nodeForm.style.left = Math.min(sx + 10, window.innerWidth - 240) + 'px'
    nodeForm.style.top = Math.min(sy + 10, window.innerHeight - 140) + 'px'
    nodeName.value = ''
    nodeRole.value = 'standard'
    nodeForm.hidden = false
    nodeName.focus()
}

function closeNodeForm() {
    nodeForm.hidden = true
    pendingPoint = null
}

function openEdgeForm(sx, sy, fromId, toId) {
    state.pendingEdge = { from: fromId, to: toId }
    edgeForm.style.left = Math.min(sx + 10, window.innerWidth - 240) + 'px'
    edgeForm.style.top = Math.min(sy + 10, window.innerHeight - 100) + 'px'
    edgeWeight.value = ''
    edgeForm.hidden = false
    edgeWeight.focus()
}

function closeEdgeForm() {
    edgeForm.hidden = true
    state.pendingEdge = null
}

function startMode(mode) {
    state.mode = mode
    state.modeFrom = state.selectedId
    showMessage('Choose target node', true)
}

function cancelMode() {
    state.mode = null
    state.modeFrom = null
    hideMessage()
}

function edgeExists(a, b) {
    return state.edges.some((edge) => pairKey(edge.from, edge.to) === pairKey(a, b))
}

function deleteSelected() {
    if (state.selectedId === null) {
        return
    }

    const id = state.selectedId

    state.nodes = state.nodes.filter((node) => node.id !== id)
    state.edges = state.edges.filter((edge) => edge.from !== id && edge.to !== id)
    state.wave = null

    saveGraph()
    selectNode(null)
    refreshRoute()
}

function clearAll() {
    state.nodes = []
    state.edges = []
    state.route = null
    state.wave = null

    cancelMode()
    saveGraph()
    selectNode(null)
}

function toggleClosed() {
    const node = getNode(state.selectedId)

    if (!node) {
        return
    }

    node.closed = !node.closed
    state.wave = null

    saveGraph()
    updateInfo()
    render()
    refreshRoute()
}

canvas.addEventListener('pointerdown', (e) => {
    const point = screenToWorld(e.clientX, e.clientY)
    const node = findNodeAt(point)

    if (state.mode) {
        if (!node) {
            cancelMode()
            return
        }

        if (node.id === state.modeFrom) {
            return
        }

        const mode = state.mode
        const fromId = state.modeFrom

        cancelMode()

        if (mode === 'connect') {
            if (edgeExists(fromId, node.id)) {
                showMessage('Referral link already exists')
                return
            }

            openEdgeForm(e.clientX, e.clientY, fromId, node.id)
        }

        if (mode === 'find') {
            runFindPath(fromId, node.id)
        }

        return
    }

    if (node) {
        selectNode(node.id)
        state.drag = {
            type: 'node',
            id: node.id,
            offsetX: point.x - node.x,
            offsetY: point.y - node.y,
        }
        return
    }

    if (e.pointerType === 'touch') {
        const now = Date.now()
        const near = Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < 30

        if (now - lastTap.time < 300 && near) {
            lastTap.time = 0
            openNodeForm(e.clientX, e.clientY)
            return
        }

        lastTap = { time: now, x: e.clientX, y: e.clientY }
    }

    state.route = null
    state.wave = null
    hideMessage()
    selectNode(null)

    state.drag = {
        type: 'pan',
        startX: e.clientX,
        startY: e.clientY,
        camX: state.camera.x,
        camY: state.camera.y,
    }
})

window.addEventListener('pointermove', (e) => {
    if (!state.drag) {
        return
    }

    if (state.drag.type === 'pan') {
        state.camera.x = state.drag.camX + (e.clientX - state.drag.startX)
        state.camera.y = state.drag.camY + (e.clientY - state.drag.startY)
        render()
    }

    if (state.drag.type === 'node') {
        const point = screenToWorld(e.clientX, e.clientY)
        const node = getNode(state.drag.id)

        node.x = point.x - state.drag.offsetX
        node.y = point.y - state.drag.offsetY
        render()
    }
})

window.addEventListener('pointerup', () => {
    if (state.drag && state.drag.type === 'node') {
        saveGraph()
    }

    state.drag = null
})

canvas.addEventListener('wheel', (e) => {
    if (!e.ctrlKey) {
        return
    }

    e.preventDefault()

    const before = screenToWorld(e.clientX, e.clientY)
    const factor = e.deltaY < 0 ? 1.1 : 1 / 1.1

    state.camera.zoom = Math.min(3, Math.max(0.3, state.camera.zoom * factor))
    state.camera.x = e.clientX - before.x * state.camera.zoom
    state.camera.y = e.clientY - before.y * state.camera.zoom

    render()
}, { passive: false })

canvas.addEventListener('dblclick', (e) => {
    if (findNodeAt(screenToWorld(e.clientX, e.clientY))) {
        return
    }

    openNodeForm(e.clientX, e.clientY)
})

nodeForm.addEventListener('submit', (e) => {
    e.preventDefault()

    const name = nodeName.value.trim()

    if (!name || !pendingPoint) {
        nodeName.focus()
        return
    }

    state.nodes.push({
        id: Math.max(0, ...state.nodes.map((node) => node.id)) + 1,
        name,
        role: nodeRole.value,
        closed: false,
        x: pendingPoint.x,
        y: pendingPoint.y,
    })

    saveGraph()
    closeNodeForm()
    render()
})

edgeForm.addEventListener('submit', (e) => {
    e.preventDefault()

    const weight = Number(edgeWeight.value)

    if (!state.pendingEdge) {
        return
    }

    if (edgeWeight.value === '' || !(weight > 0)) {
        showMessage('Waiting time must be a positive number')
        edgeWeight.focus()
        return
    }

    const { from, to } = state.pendingEdge

    if (!edgeExists(from, to)) {
        state.edges.push({ from, to, weight })
        saveGraph()
    }

    closeEdgeForm()
    hideMessage()
    updateInfo()
    render()
    refreshRoute()
})

document.addEventListener('pointerdown', (e) => {
    if (!nodeForm.hidden && !nodeForm.contains(e.target)) {
        closeNodeForm()
    }

    if (!edgeForm.hidden && !edgeForm.contains(e.target)) {
        closeEdgeForm()
    }
}, true)

info.addEventListener('click', (e) => {
    if (e.target.id === 'btnNearest') {
        runNearest(state.selectedId)
    }
})

btnSave.addEventListener('click', saveImage)
btnDelete.addEventListener('click', deleteSelected)
btnClear.addEventListener('click', clearAll)
btnToggle.addEventListener('click', toggleClosed)
btnStep.addEventListener('click', stepBfs)

btnConnect.addEventListener('click', () => {
    if (state.selectedId !== null) {
        startMode('connect')
    }
})

btnFind.addEventListener('click', () => {
    if (state.selectedId === null) {
        showMessage('Select a starting desk first')
        return
    }

    startMode('find')
})

window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeNodeForm()
        closeEdgeForm()
        cancelMode()
        return
    }

    const typing = ['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName)

    if (typing) {
        return
    }

    if (e.key === 'Delete' || e.key === 'Backspace') {
        e.preventDefault()
        deleteSelected()
    }

    if (e.key === 'c' || e.key === 'C') {
        toggleClosed()
    }

    if (e.key === 'n' || e.key === 'N') {
        runNearest(state.selectedId)
    }
})

window.addEventListener('resize', resize)

loadGraph()
resize()