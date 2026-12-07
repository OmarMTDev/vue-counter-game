import { reactive } from 'vue'

export const modalStore = reactive({
  state: {
    show: false,
    char: {}
  },
  openModal(char = {}){
    this.state.show = true

    console.log("DEBUG -",char.url)

    if (Object.keys(char).length) {
      this.state.char = char
    }
  },
  closeModal(){
    this.state.show = false
    this.state.char = {}
  },
})
