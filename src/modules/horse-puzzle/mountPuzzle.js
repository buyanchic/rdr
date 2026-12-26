const horse = [
    {shape: 'tail', label: 'Хвост', width: 22, height: 32, target: [19, 57], start: [20, 22]},
    {shape: 'rear-legs', label: 'Задние ноги', width: 24, height: 33, target: [34, 68], start: [26, 79]},
    {shape: 'front-legs', label: 'Передние ноги', width: 22, height: 34, target: [58, 68.5], start: [76, 79]},
    {shape: 'body', label: 'Туловище', width: 42, height: 25, target: [44, 53], start: [49, 49], angles: [180]},
    {shape: 'head', label: 'Голова', width: 37, height: 40, target: [71.5, 42], start: [79, 20]},
]

const snapDistance = 7
const grabOffsets = [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [1, -1], [-1, 1], [1, 1]]
const clamp = (value, min, max) => Math.max(min, Math.min(max, value))

function makeShape(document, piece, tag) {
    const shape = document.createElement(tag)
    shape.className = 'horse-shape horse-' + piece.shape
    shape.style.width = piece.width + '%'
    shape.style.height = piece.height + '%'
    return shape
}

export function mountPuzzle(section) {
    const board = section.querySelector('.puzzle-board')
    const example = section.querySelector('.puzzle-example')
    const status = section.querySelector('#puzzle-status')
    const resetButton = section.querySelector('#puzzle-reset')
    const document = section.ownerDocument
    const pieces = []
    let drag = null
    let topLayer = 0

    function raiseGroup(group) {
        const layer = ++topLayer
        // Equal layers let parts overlap in the same DOM order as the preview.
        for (const member of group) member.button.style.zIndex = layer
    }

    function draw(piece) {
        piece.button.style.left = piece.x + '%'
        piece.button.style.top = piece.y + '%'
        piece.button.style.rotate = piece.angle + 'deg'
    }

    function movementLimits(group) {
        const limits = {minX: -Infinity, maxX: Infinity, minY: -Infinity, maxY: Infinity}
        for (const piece of group) {
            const sideways = piece.angle % 180 !== 0
            const halfWidth = (sideways ? piece.height : piece.width) / 2
            const halfHeight = (sideways ? piece.width : piece.height) / 2
            limits.minX = Math.max(limits.minX, halfWidth - piece.x)
            limits.maxX = Math.min(limits.maxX, 100 - halfWidth - piece.x)
            limits.minY = Math.max(limits.minY, halfHeight - piece.y)
            limits.maxY = Math.min(limits.maxY, 100 - halfHeight - piece.y)
        }
        return limits
    }

    function move(piece, x, y) {
        const {minX, maxX, minY, maxY} = movementLimits(piece.group)
        const dx = clamp(x - piece.x, minX, maxX)
        const dy = clamp(y - piece.y, minY, maxY)
        for (const member of piece.group) {
            member.x += dx
            member.y += dy
            draw(member)
        }
    }

    function settle(piece) {
        if (piece.angle !== 0) return

        while (piece.group.size < pieces.length) {
            const {minX, maxX, minY, maxY} = movementLimits(piece.group)
            let closest = null
            let distance = snapDistance
            for (const other of pieces) {
                if (other.group === piece.group || other.angle !== 0) continue
                const dx = (other.x - other.target[0]) - (piece.x - piece.target[0])
                const dy = (other.y - other.target[1]) - (piece.y - piece.target[1])
                if (dx < minX || dx > maxX || dy < minY || dy > maxY) continue
                const gap = Math.hypot(dx, dy)
                if (gap > distance) continue
                closest = {group: other.group, dx, dy}
                distance = gap
            }
            if (!closest) return

            move(piece, piece.x + closest.dx, piece.y + closest.dy)
            const group = new Set([...piece.group, ...closest.group])
            for (const member of group) member.group = group
            raiseGroup(group)
        }

        for (const member of piece.group) {
            member.placed = true
            member.button.classList.add('placed')
        }
        board.classList.add('solved')
        status.textContent = 'Лошадь собрана!'
    }

    function rotate(piece) {
        if (piece.group.size > 1) return
        piece.angle = (piece.angle + 90) % 360
        move(piece, piece.x, piece.y)
        settle(piece)
    }

    for (const part of horse) {
        const preview = makeShape(document, part, 'span')
        preview.style.left = part.target[0] + '%'
        preview.style.top = part.target[1] + '%'
        example.append(preview)

        const button = makeShape(document, part, 'button')
        button.type = 'button'
        button.classList.add('puzzle-piece')
        button.setAttribute('aria-label', part.label)
        const piece = {...part, button}
        pieces.push(piece)
        board.append(button)

        button.addEventListener('pointermove', event => {
            if (drag?.id !== event.pointerId) return
            const dx = event.clientX - drag.startX
            const dy = event.clientY - drag.startY
            if (Math.hypot(dx, dy) > 4) drag.moved = true
            if (!drag.moved) return
            const bounds = board.getBoundingClientRect()
            move(piece, drag.x + dx / bounds.width * 100, drag.y + dy / bounds.height * 100)
        })

        function cancelDrag(event) {
            if (drag?.id !== event.pointerId) return
            drag = null
            button.classList.remove('dragging')
        }

        button.addEventListener('lostpointercapture', cancelDrag)
        button.addEventListener('pointercancel', cancelDrag)

        button.addEventListener('pointerup', event => {
            if (drag?.id !== event.pointerId) return
            const {moved} = drag
            drag = null
            button.classList.remove('dragging')
            if (moved) settle(piece)
            else rotate(piece)
        })

        button.addEventListener('click', event => {
            if (event.detail === 0 && !piece.placed) rotate(piece)
        })

        button.addEventListener('keydown', event => {
            const step = {ArrowLeft: [-3, 0], ArrowRight: [3, 0], ArrowUp: [0, -3], ArrowDown: [0, 3]}[event.key]
            if (!step || piece.placed) return
            event.preventDefault()
            move(piece, piece.x + step[0], piece.y + step[1])
            settle(piece)
        })
    }

    function pieceAt(event) {
        const direct = pieces.find(piece => piece.button === event.target)
        if (direct || event.target !== board) return direct

        // A clipped shape has no hit area just outside its visible edge.
        for (const radius of [4, 8]) {
            for (const [x, y] of grabOffsets) {
                const target = document.elementFromPoint(event.clientX + x * radius, event.clientY + y * radius)
                const nearby = pieces.find(piece => piece.button === target)
                if (nearby) return nearby
            }
        }
    }

    function startDrag(event) {
        if (event.button !== 0 || drag) return
        const piece = pieceAt(event)
        if (!piece || piece.placed) return

        raiseGroup(piece.group)
        piece.button.setPointerCapture(event.pointerId)
        piece.button.classList.add('dragging')
        drag = {
            id: event.pointerId,
            button: piece.button,
            startX: event.clientX,
            startY: event.clientY,
            x: piece.x,
            y: piece.y,
            moved: false
        }
    }

    function reset() {
        const current = drag
        drag = null
        if (current?.button.hasPointerCapture(current.id)) {
            current.button.releasePointerCapture(current.id)
        }
        topLayer = 0
        pieces.forEach(piece => {
            const angles = piece.angles ?? [90, 180, 270]
            piece.angle = angles[Math.floor(Math.random() * angles.length)]
            piece.group = new Set([piece])
            piece.x = piece.start[0]
            piece.y = piece.start[1]
            piece.placed = false
            piece.button.style.removeProperty('z-index')
            piece.button.classList.remove('placed', 'dragging')
            move(piece, ...piece.start)
        })
        board.classList.remove('solved')
        status.textContent = ''
    }

    board.addEventListener('pointerdown', startDrag)
    resetButton.addEventListener('click', reset)
    reset()

    return () => {
        board.removeEventListener('pointerdown', startDrag)
        resetButton.removeEventListener('click', reset)
        board.replaceChildren()
        example.replaceChildren()
    }
}
