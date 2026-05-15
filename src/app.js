import 'bootstrap'
import 'bootstrap/dist/css/bootstrap.min.css'
import './style.css'

const modalState = {
    _show: false,
    get show() {
        return this._show
    },
    set show(value) {
        this._show = value
        renderModal()
    }
}

const doc = {
    openModal: document.getElementById('openModal'),
    modalBox: document.getElementById('modalBox'),
    modal: document.querySelector('.modal'),
    modalBackdrop: document.querySelector('.modal-backdrop'),
    btnClose: document.querySelector('.btn-close'),
    closeButton: document.querySelector('#closeButton')
}

function renderModal() {
    if(modalState.show) {
        doc.modalBox.classList.add('d-block')
        doc.modal.classList.add('d-block')
        setTimeout(() => {
            doc.modal.classList.add('show')    
        }, 10)
        doc.modalBackdrop.classList.add('show')
        doc.modalBackdrop.classList.add('d-block')
    }else {
        doc.modal.classList.remove('show')
        doc.modalBackdrop.classList.remove('show')
        setTimeout(() => {
            doc.modalBox.classList.remove('d-block')
            doc.modal.classList.remove('d-block')
            doc.modalBackdrop.classList.remove('d-block')            
        }, 150)        
    }
}

doc.openModal.addEventListener('click', () => {
    modalState.show = true
})

doc.closeButton.addEventListener('click', () => {
    modalState.show = false
})

doc.btnClose.addEventListener('click', () => {
    modalState.show = false
})