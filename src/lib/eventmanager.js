export default class EventManager {
    constructor(debug = false) {
        this.topics = {}
        this.lastUID = 0
        this.debug = debug
    }

    // O(1)
    subscribe = (topic, handler) => {
        if (!this.topics.hasOwnProperty(topic)) {
            this.topics[topic] = []
        }

        let token = (++this.lastUID).toString()
        this.topics[topic].push({ token, handler })

        return token
    }

    // O(t*s), onde
    // t = número de tópicos
    // s = número de subscribers por tópico
    unsubscribe = (token) => {
        for (let topic in this.topics) {
            for (let i = 0; i < this.topics[topic].length; i++) {
                if (this.topics[topic][i].token === token) {
                    this.topics[topic].splice(i, 1)
                    return token
                }
            }
        }

        // Nada encontrado
        return false
    }

    publish = (topic, data) => {
        if (!(topic in this.topics)) return false

        for (let i = 0; i < this.topics[topic].length; i++) {
            try {
                if (this.debug) console.log(topic, data)

                this.topics[topic][i].handler(data)
            } catch (e) {
                console.error(e)
            }
        }
        
        return true
    }

}
