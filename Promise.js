/**
 * 
 * 
 */

// 声明构造函数
function Promise(executor) {

    // 属性
    this.PromiseState = 'pending'
    this.PromiseResult = null
    this.callbacks = []

    const self = this

    // resolve 函数
    function resolve(value) {
        if (self.PromiseState !== 'pending') {
            return
        }
        // 1.修改对象的状态：PromiseState
        self.PromiseState = 'fulfilled'
        // 2.设置结果：PromiseResult
        self.PromiseResult = value

        // 执行回调函数
        self.callbacks.forEach(item => {
            if (item.callback.onResolved) {
                item.callback.onResolved(value)
            }
        })

    }

    // reject 函数
    function reject(reason) {
        if (self.PromiseState !== 'pending') {
            return
        }
        self.PromiseState = 'rejected'
        self.PromiseResult = reason

        self.callbacks.forEach(item => {
            if (item.callback.onRejected) {
                item.callback.onRejected(value)
            }
        })
    }

    // 抓取异常
    try {
        // 同步调用执行器函数：executor
        executor(resolve, reject)
    } catch (error) {
        reject(error)
    }
}

// then 方法
Promise.prototype.then = function (onResolved, onRejected) {
    const state = this.PromiseState
    const result = this.PromiseResult

    return new Promise((resolve, reject) => {
        if (state === 'fulfilled') {
            let result = onResolved(result)
            if (result instanceof Promise) {
                result.then(s => {
                    resolve(s)
                }, j => {
                    reject(j)
                })
            } else {
                resolve(result)
            }
        }
        else if (state === 'rejected') {
            let result = onRejected(result)
            if (result instanceof Promise) {
                result.then(s => {
                    resolve(s)
                }, j => {
                    reject(j)
                })
            } else {
                reject(result)
            }
        }
        // 保存回调函数
        else if (state === 'pending') {
            this.callbacks.push({
                onResolved,
                onRejected
            })
        }
    })
}