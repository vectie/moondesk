// Generated MoonBit module from ui/desk-web/mooncode_compare_runtime_js/module.mbt
function _M0TPC35async8internal9coroutine9Scheduler(param0, param1, param2, param3) {
  this.coro_id = param0;
  this.curr_coro = param1;
  this.run_later = param2;
  this.all_coros = param3;
}
function _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGRP411moonbitlang5async8internal9coroutine9CoroutineE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function $oob() {
  throw new Error("Index out of bounds");
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function _M0TPB13StringBuilder(param0) {
  this.val = param0;
}
var _M0FPB12random__seed = () => {
  const cryptoObj = globalThis.crypto;
  if (cryptoObj != null && typeof cryptoObj.getRandomValues === "function") {
    try {
      const array = new Uint32Array(1);
      cryptoObj.getRandomValues(array);
      return array[0] | 0; // Convert to signed 32
    } catch (_) {
      // The host refuses Web Crypto here, e.g. Workers at module load
    }
  }
  return Math.floor(Math.random() * 0x100000000) | 0; // Fallback to Math.random
};
function _M0TPB6Hasher(param0) {
  this.acc = param0;
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
function _M0TPB4IterGRP411moonbitlang5async8internal9coroutine9CoroutineE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPC15deque5DequeGRPC35async8internal9coroutine9CoroutineE(param0, param1, param2) {
  this.buf = param0;
  this.len = param1;
  this.head = param2;
}
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
function _M0TPC13set3SetGRPC35async8internal9coroutine9CoroutineE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPC13set5EntryGRPC35async8internal9coroutine9CoroutineE(param0, param1, param2, param3, param4) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
}
function _M0TPC13set5EntryGRP411moonbitlang5async8internal9coroutine9CoroutineE(param0, param1, param2, param3, param4) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
}
function _M0TPB8MutLocalGORPC13set5EntryGRP411moonbitlang5async8internal9coroutine9CoroutineEE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
}
function _M0TPC13ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP411moonbitlang5async8internal9coroutine5State4Done() {}
_M0DTP411moonbitlang5async8internal9coroutine5State4Done.prototype.$tag = 0;
var _M0DTP411moonbitlang5async8internal9coroutine5State4Done__ = new _M0DTP411moonbitlang5async8internal9coroutine5State4Done();
function _M0DTP411moonbitlang5async8internal9coroutine5State4Fail(param0) {
  this._0 = param0;
}
_M0DTP411moonbitlang5async8internal9coroutine5State4Fail.prototype.$tag = 1;
function _M0DTP411moonbitlang5async8internal9coroutine5State9Cancelled() {}
_M0DTP411moonbitlang5async8internal9coroutine5State9Cancelled.prototype.$tag = 2;
var _M0DTP411moonbitlang5async8internal9coroutine5State9Cancelled__ = new _M0DTP411moonbitlang5async8internal9coroutine5State9Cancelled();
function _M0DTP411moonbitlang5async8internal9coroutine5State7Running() {}
_M0DTP411moonbitlang5async8internal9coroutine5State7Running.prototype.$tag = 3;
var _M0DTP411moonbitlang5async8internal9coroutine5State7Running__ = new _M0DTP411moonbitlang5async8internal9coroutine5State7Running();
function _M0DTP411moonbitlang5async8internal9coroutine5State7Suspend(param0) {
  this._0 = param0;
}
_M0DTP411moonbitlang5async8internal9coroutine5State7Suspend.prototype.$tag = 4;
function _M0DTPC16result6ResultGOuRPB9CancelledE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGOuRPB9CancelledE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGOuRPB9CancelledE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGOuRPB9CancelledE2Ok.prototype.$tag = 1;
function _M0DTPC15error5Error52vectie_2fmoondesk_2dweb_2fbridge_2eInvalid_2eInvalid(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error52vectie_2fmoondesk_2dweb_2fbridge_2eInvalid_2eInvalid.prototype.$tag = 3;
function _M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled() {}
_M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled.prototype.$tag = 2;
var _M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled__ = new _M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled();
function _M0DTPC15error5Error54moonbit_2dcommunity_2frabbita_2fjs_2eError___2eError__(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error54moonbit_2dcommunity_2frabbita_2fjs_2eError___2eError__.prototype.$tag = 1;
function _M0DTPC15error5Error51moonbitlang_2fasync_2fjs__async_2eJsError_2eJsError(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error51moonbitlang_2fasync_2fjs__async_2eJsError_2eJsError.prototype.$tag = 0;
function _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(param0) {
  this._0 = param0;
}
_M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0.prototype.$tag = 0;
function _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__0.prototype.$tag = 0;
function _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27011_2atry_2f98(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27011_2atry_2f98.prototype.$tag = 1;
function _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2.prototype.$tag = 2;
function _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101.prototype.$tag = 3;
function _M0TP411moonbitlang5async8internal9coroutine9Coroutine(param0, param1, param2, param3, param4, param5, param6) {
  this.coro_id = param0;
  this.state = param1;
  this.shielded = param2;
  this.cancelled = param3;
  this.ready = param4;
  this.downstream = param5;
  this.loc = param6;
}
function _M0DTPC16result6ResultGOuRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGOuRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(param0) {
  this._0 = param0;
}
_M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167.prototype.$tag = 0;
function _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162.prototype.$tag = 1;
function _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2.prototype.$tag = 2;
function _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None() {}
_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__ = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None();
function _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some.prototype.$tag = 1;
function _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176(param0) {
  this._0 = param0;
}
_M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176.prototype.$tag = 0;
function _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(param0) {
  this._0 = param0;
}
_M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1.prototype.$tag = 1;
var _M0FP411moonbitlang5async8internal11event__loop12set__timeout = (duration, f) => setTimeout(f, duration);
var _M0MP311moonbitlang5async9js__async15AbortController5abort = (controller) => controller.abort();
var _M0MP311moonbitlang5async9js__async7JsValue4then = (p, resolve, reject) => p.then(resolve, reject);
function _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94.prototype.$tag = 0;
function _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1.prototype.$tag = 1;
function _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95.prototype.$tag = 2;
function _M0TP311moonbitlang5async9js__async13PromiseWaiterGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0, param1, param2) {
  this.coro = param0;
  this.ret = param1;
  this.err = param2;
}
var _M0MP311moonbitlang5async9js__async11AbortSignal7aborted = (signal) => signal.aborted;
var _M0MP311moonbitlang5async9js__async11AbortSignal9on__abort = (signal, f) => signal.addEventListener('abort', f, { once: true });
var _M0MP311moonbitlang5async9js__async11AbortSignal23remove__abort__listener = (signal, f) => signal.removeEventListener('abort', f);
var _M0MP311moonbitlang5async9js__async7JsValue12abort__error = () => {
   const err = new Error()
   err.name = 'AbortError'
   return err
 };
var _M0MP311moonbitlang5async9js__async7JsValue12new__promise = (f) => new Promise(f);
function _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE19_2adefer__try_2f148(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE19_2adefer__try_2f148.prototype.$tag = 0;
function _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1.prototype.$tag = 1;
function _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153.prototype.$tag = 2;
function _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3.prototype.$tag = 3;
var _M0MP311moonbitlang5async9js__async7JsValue10to__string = (v) => v.toString();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10to__string = (self) => self.toString();
var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi = (self, args) => new self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value4null = () => null;
var _M0MP319moonbit_2dcommunity7rabbita2js7Error__9wrap__ffi = (op, on_ok, on_error) => { try { on_ok(op()); } catch (e) { on_error(e); } };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value9undefined = () => undefined;
function _M0TPB8MutLocalGRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__EE(param0) {
  this.val = param0;
}
function _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok.prototype.$tag = 1;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool = (value) => Object.is(typeof value, 'boolean');
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number = (n) => Object.is(typeof n, "number");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
var _M0MP319moonbit_2dcommunity7rabbita2js7Error__10cause__ffi = (self) => self.cause;
function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie14moondesk_2dweb6bridge7InvalidE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie14moondesk_2dweb6bridge7InvalidE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie14moondesk_2dweb6bridge7InvalidE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie14moondesk_2dweb6bridge7InvalidE2Ok.prototype.$tag = 1;
function _M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4None() {}
_M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4None__ = new _M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4None();
function _M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4Some.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb6bridge42_24vectie_2fmoondesk_2dweb_2fbridge_2ewaitL5StateS2008State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb6bridge42_24vectie_2fmoondesk_2dweb_2fbridge_2ewaitL5StateS2008State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb6bridge45_24vectie_2fmoondesk_2dweb_2fbridge_2epromiseL5StateS21412_2atry_2f151(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb6bridge45_24vectie_2fmoondesk_2dweb_2fbridge_2epromiseL5StateS21412_2atry_2f151.prototype.$tag = 0;
function _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None() {}
_M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None__ = new _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None();
function _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4Some.prototype.$tag = 1;
function _M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS2298State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS2298State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS22912_2atry_2f186(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS22912_2atry_2f186.prototype.$tag = 1;
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS2768State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS2768State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS2768State__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS2768State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS3158State__0(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS3158State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS3158State__1(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS3158State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS3158State__2(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS3158State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS3158State__3(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS3158State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS3118State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS3118State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS4128State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS4128State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS4128State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
}
_M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS4128State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS4708State__0(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS4708State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS4708State__1(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS4708State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS4708State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
  this._11 = param11;
  this._12 = param12;
}
_M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS4708State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS4708State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
  this._11 = param11;
}
_M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS4708State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS4708State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
  this._11 = param11;
  this._12 = param12;
}
_M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS4708State__4.prototype.$tag = 4;
function _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS5688State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS5688State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS5688State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
}
_M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS5688State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS6028State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS6028State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS6028State__1(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS6028State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS6028State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
}
_M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS6028State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS6068State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS6068State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS6068State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
}
_M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS6068State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS6068State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
}
_M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS6068State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS6948State__0(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS6948State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS6948State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
}
_M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS6948State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS7488State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS7488State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS7488State__1(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS7488State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS7488State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
  this._11 = param11;
}
_M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS7488State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS7488State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
}
_M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS7488State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS8088State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS8088State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS80819_2adefer__try_2f233(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS80819_2adefer__try_2f233.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS8088State__2(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS8088State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS8138State__0(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
}
_M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS8138State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS8138State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
  this._11 = param11;
  this._12 = param12;
  this._13 = param13;
}
_M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS8138State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS8138State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
  this._11 = param11;
  this._12 = param12;
  this._13 = param13;
  this._14 = param14;
  this._15 = param15;
}
_M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS8138State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS8138State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
  this._11 = param11;
  this._12 = param12;
  this._13 = param13;
  this._14 = param14;
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
}
_M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS8138State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS8138State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
  this._11 = param11;
  this._12 = param12;
  this._13 = param13;
  this._14 = param14;
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
}
_M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS8138State__4.prototype.$tag = 4;
function _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS8138State__5(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
  this._11 = param11;
  this._12 = param12;
  this._13 = param13;
  this._14 = param14;
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
}
_M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS8138State__5.prototype.$tag = 5;
function _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS8208State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS8208State__0.prototype.$tag = 0;
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS3068State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS3068State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS4168State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS4168State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS4088State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS4088State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS5638State__0(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
}
_M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS5638State__0.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC15error5ErrorE2Ok.prototype.$tag = 1;
var _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow = { method_0: _M0IP016_24default__implPB4Show6outputGsE, method_1: _M0IPC16string6StringPB4Show10to__string };
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
function _M0FP15Error22_2ato__string__default(_e) {
  return _M0FP15Error10_2amethods[_e.$tag]._0;
}
function _M0FP15Error10to__string(_e) {
  const _f = _M0FP15Error10_2amethods[_e.$tag]._1;
  return _f(_e);
}
var _M0FP15Error13_2amethods__0 = { _0: "", _1: _M0IP016_24default__implPB4Show10to__stringGRP311moonbitlang5async9js__async7JsErrorE };
var _M0FP15Error13_2amethods__1 = { _0: "", _1: _M0IP016_24default__implPB4Show10to__stringGRP319moonbit_2dcommunity7rabbita2js7Error__E };
var _M0FP15Error13_2amethods__2 = { _0: "moonbitlang/core/builtin.Cancelled.Cancelled", _1: _M0FP15Error22_2ato__string__default };
var _M0FP15Error13_2amethods__3 = { _0: "vectie/moondesk-web/bridge.Invalid.Invalid", _1: _M0FP15Error22_2ato__string__default };
var _M0FP15Error10_2amethods = [_M0FP15Error13_2amethods__0, _M0FP15Error13_2amethods__1, _M0FP15Error13_2amethods__2, _M0FP15Error13_2amethods__3];
var _M0MPB4Iter4nextN6constrS107GRP411moonbitlang5async8internal9coroutine9CoroutineE = 0;
var _M0MPB4Iter4nextN6constrS108GRP411moonbitlang5async8internal9coroutine9CoroutineE = 0;
var _M0MPB4Iter4IterN6constrS117GRP411moonbitlang5async8internal9coroutine9CoroutineE = 0;
var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
var _M0FP36vectie14moondesk_2dweb6bridge7missing = _M0FP36vectie14moondesk_2dweb6bridge6global("undefined");
var _M0FPB4seed = _M0FPB12random__seed();
const _bind = [];
const _tmp = _M0MPC15deque5Deque5DequeGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind, 0, 0), undefined);
const _bind$2 = [];
var _M0FPC35async8internal9coroutine9scheduler = new _M0TPC35async8internal9coroutine9Scheduler(0, undefined, _tmp, _M0MPC13set3Set3SetGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind$2, 0, 0), undefined));
var _M0FP411moonbitlang5async8internal9coroutine9scheduler = _M0FPC35async8internal9coroutine9scheduler;
var _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS430 = 1;
const _p = _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita2js5ValueE();
var _M0FP36vectie14moondesk_2dweb6bridge11null__value = _p;
function _M0FPB13consume4__acc(acc, input) {
  const _p$2 = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
  return Math.imul(_p$2 << 17 | (_p$2 >>> 15 | 0), 668265263) | 0;
}
function _M0MPB6Hasher8consume4(self, input) {
  self.acc = _M0FPB13consume4__acc(self.acc, input);
}
function _M0MPB6Hasher13combine__uint(self, value) {
  self.acc = (self.acc >>> 0) + (4 >>> 0) | 0;
  _M0MPB6Hasher8consume4(self, value);
}
function _M0MPB18UninitializedArray21clamped__view_2einnerGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, start, end) {
  const len = self.length;
  const lo = start < 0 ? 0 : start > len ? len : start;
  let hi;
  if (end === undefined) {
    hi = len;
  } else {
    const _Some = end;
    const _end = _Some;
    hi = _end < 0 ? 0 : _end > len ? len : _end;
  }
  const hi$2 = hi > lo ? hi : lo;
  return new _M0TPB9ArrayViewGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, lo, hi$2);
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP411moonbitlang5async8internal9coroutine9CoroutineEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < len) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp$2 = len - 1 | 0;
    let _tmp$3 = len > 0;
    while (true) {
      const i = _tmp$2;
      const _more = _tmp$3;
      if (_more) {
        const _tmp$4 = dst_offset + i | 0;
        const _tmp$5 = src_offset + i | 0;
        if (_tmp$4 >>> 0 < dst.length) {
          dst[_tmp$4] = _tmp$5 >>> 0 < src.length ? src[_tmp$5] : $oob();
        } else {
          $oob();
        }
        _tmp$2 = i - 1 | 0;
        _tmp$3 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPB18UninitializedArray12unsafe__blitGRP411moonbitlang5async8internal9coroutine9CoroutineE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP411moonbitlang5async8internal9coroutine9CoroutineEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGRP411moonbitlang5async8internal9coroutine9CoroutineE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGRP411moonbitlang5async8internal9coroutine9CoroutineE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGRP411moonbitlang5async8internal9coroutine9CoroutineE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp$2;
  if (allocate_len >= 0) {
    let _tmp$3;
    if (len >= 0) {
      let _tmp$4;
      const _p$2 = src.length;
      if (src_offset >= 0 && src_offset <= (_p$2 - len | 0)) {
        _tmp$4 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$4 = false;
      }
      _tmp$3 = _tmp$4;
    } else {
      _tmp$3 = false;
    }
    _tmp$2 = _tmp$3;
  } else {
    _tmp$2 = false;
  }
  if (_tmp$2) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGRP411moonbitlang5async8internal9coroutine9CoroutineE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$2 = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$3 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$4 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$5 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$6 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$6}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
  self.val = `${self.val}${str}`;
}
function _M0MPB6Hasher12combine__int(self, value) {
  _M0MPB6Hasher13combine__uint(self, value);
}
function _M0MPB6Hasher7combineGRPC35async8internal9coroutine9CoroutineE(self, value) {
  _M0IPC35async8internal9coroutine9CoroutinePB4Hash13hash__combine(value, self);
}
function _M0MPB6Hasher7combineGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, value) {
  _M0IP411moonbitlang5async8internal9coroutine9CoroutinePB4Hash13hash__combine(value, self);
}
function _M0MPB6Hasher14Hasher_2einner(seed) {
  return new _M0TPB6Hasher((seed >>> 0) + (374761393 >>> 0) | 0);
}
function _M0MPB6Hasher6Hasher(seed$46$opt) {
  let seed;
  if (seed$46$opt === undefined) {
    seed = _M0FPB4seed;
  } else {
    const _Some = seed$46$opt;
    seed = _Some;
  }
  return _M0MPB6Hasher14Hasher_2einner(seed);
}
function _M0FPB14avalanche__acc(acc) {
  let acc$2 = acc;
  acc$2 = acc$2 ^ (acc$2 >>> 15 | 0);
  acc$2 = Math.imul(acc$2, -2048144777) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 13 | 0);
  acc$2 = Math.imul(acc$2, -1028477379) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 16 | 0);
  return acc$2;
}
function _M0FPB13finalize__acc(acc) {
  return _M0FPB14avalanche__acc(acc);
}
function _M0MPB6Hasher8finalize(self) {
  return _M0FPB13finalize__acc(self.acc);
}
function _M0IP016_24default__implPB4Hash4hashGRPC35async8internal9coroutine9CoroutineE(self) {
  const h = _M0MPB6Hasher6Hasher(undefined);
  _M0MPB6Hasher7combineGRPC35async8internal9coroutine9CoroutineE(h, self);
  return _M0MPB6Hasher8finalize(h);
}
function _M0IP016_24default__implPB4Hash4hashGRP411moonbitlang5async8internal9coroutine9CoroutineE(self) {
  const h = _M0MPB6Hasher6Hasher(undefined);
  _M0MPB6Hasher7combineGRP411moonbitlang5async8internal9coroutine9CoroutineE(h, self);
  return _M0MPB6Hasher8finalize(h);
}
function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPC16string6String21clamped__view_2einner(self, start, end) {
  const len = self.length;
  let lo;
  if (start <= 0) {
    lo = 0;
  } else {
    if (start >= len) {
      lo = len;
    } else {
      let _tmp$2;
      const _p$2 = self.charCodeAt(start);
      if (_p$2 >= 56320 && _p$2 <= 57343) {
        const _p$3 = self.charCodeAt(start - 1 | 0);
        _tmp$2 = _p$3 >= 55296 && _p$3 <= 56319;
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
        lo = start + 1 | 0;
      } else {
        lo = start;
      }
    }
  }
  let hi;
  if (end === undefined) {
    hi = len;
  } else {
    const _Some = end;
    const _e = _Some;
    if (_e <= 0) {
      hi = 0;
    } else {
      if (_e >= len) {
        hi = len;
      } else {
        let _tmp$2;
        const _p$2 = self.charCodeAt(_e);
        if (_p$2 >= 56320 && _p$2 <= 57343) {
          const _p$3 = self.charCodeAt(_e - 1 | 0);
          _tmp$2 = _p$3 >= 55296 && _p$3 <= 56319;
        } else {
          _tmp$2 = false;
        }
        if (_tmp$2) {
          hi = _e - 1 | 0;
        } else {
          hi = _e;
        }
      }
    }
  }
  return lo >= hi ? new _M0TPC16string10StringView(self, lo, lo) : new _M0TPC16string10StringView(self, lo, hi);
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  _M0IPB13StringBuilderPB6Logger11write__view(self, _M0MPC16string6String21clamped__view_2einner(value, start, start + len | 0));
}
function _M0IP016_24default__implPB4Show6outputGsE(self, logger) {
  logger.method_table.method_0(logger.self, self);
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show10to__stringGRP311moonbitlang5async9js__async7JsErrorE(self) {
  const logger = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IP311moonbitlang5async9js__async7JsErrorPB4Show6output(self, { self: logger, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  return logger.val;
}
function _M0IP016_24default__implPB4Show10to__stringGRP319moonbit_2dcommunity7rabbita2js7Error__E(self) {
  const logger = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IP319moonbit_2dcommunity7rabbita2js7Error__PB4Show6output(self, { self: logger, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  return logger.val;
}
function _M0MPB6Logger13write__objectGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, obj) {
  _M0IP319moonbit_2dcommunity7rabbita2js5ValuePB4Show6output(obj, self);
}
function _M0MPB4Iter4nextGRP411moonbitlang5async8internal9coroutine9CoroutineE(self) {
  const _func = self.f;
  const result = _func();
  const _bind$3 = self.size_hint;
  if (result === undefined) {
    self.size_hint = _M0MPB4Iter4nextN6constrS108GRP411moonbitlang5async8internal9coroutine9CoroutineE;
  } else {
    if (_bind$3 === undefined) {
    } else {
      const _Some = _bind$3;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS107GRP411moonbitlang5async8internal9coroutine9CoroutineE;
    }
  }
  return result;
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPB4Iter4IterGRP411moonbitlang5async8internal9coroutine9CoroutineE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS117GRP411moonbitlang5async8internal9coroutine9CoroutineE;
  }
  return new _M0TPB4IterGRP411moonbitlang5async8internal9coroutine9CoroutineE(f, size_hint$2);
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0MPC16string10StringView16lexical__compare(self, other) {
  const self_len = self.end - self.start | 0;
  const other_len = other.end - other.start | 0;
  const min_len = self_len < other_len ? self_len : other_len;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < min_len) {
      const x = self.str.charCodeAt(self.start + i | 0);
      const y = other.str.charCodeAt(other.start + i | 0);
      if (x !== y) {
        return x < y ? -1 : 1;
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return $compare_int(self_len, other_len);
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0IPC16string6StringPB4Show10to__string(self) {
  return self;
}
function _M0MPC16string6String16lexical__compare(self, other) {
  return _M0MPC16string10StringView16lexical__compare(new _M0TPC16string10StringView(self, 0, self.length), new _M0TPC16string10StringView(other, 0, other.length));
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0MPC15array5Array20unsafe__make__uninitGRP319moonbit_2dcommunity7rabbita2js5ValueE(len) {
  return new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE(new Array(len), len);
}
function _M0MPC16option6Option6unwrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(self) {
  if (self.$tag === 0) {
    return $panic();
  } else {
    const _Some = self;
    return _Some._0;
  }
}
function _M0MPC13int3Int20next__power__of__two(self) {
  if (self >= 0) {
    if (self <= 1) {
      return 1;
    }
    if (self > 1073741824) {
      return 1073741824;
    }
    return (2147483647 >> (Math.clz32(self - 1 | 0) - 1 | 0)) + 1 | 0;
  } else {
    return $panic();
  }
}
function _M0IPC13int3IntPB4Hash13hash__combine(self, hasher) {
  _M0MPB6Hasher12combine__int(hasher, self);
}
function _M0MPC15deque5Deque9as__viewsGRP411moonbitlang5async8internal9coroutine9CoroutineE(self) {
  if (self.len !== 0) {
    const _buf = self.buf;
    const _head = self.head;
    const _len = self.len;
    const cap = _buf.length;
    const head_len = cap - _head | 0;
    if (head_len >= _len) {
      const _tmp$2 = _M0MPB18UninitializedArray21clamped__view_2einnerGRP411moonbitlang5async8internal9coroutine9CoroutineE(_buf, _head, _head + _len | 0);
      const _bind$3 = [];
      return { _0: _tmp$2, _1: new _M0TPB9ArrayViewGRP411moonbitlang5async8internal9coroutine9CoroutineE(_bind$3, 0, 0) };
    } else {
      return { _0: _M0MPB18UninitializedArray21clamped__view_2einnerGRP411moonbitlang5async8internal9coroutine9CoroutineE(_buf, _head, cap), _1: _M0MPB18UninitializedArray21clamped__view_2einnerGRP411moonbitlang5async8internal9coroutine9CoroutineE(_buf, 0, _len - head_len | 0) };
    }
  } else {
    const _bind$3 = [];
    const _tmp$2 = new _M0TPB9ArrayViewGRP411moonbitlang5async8internal9coroutine9CoroutineE(_bind$3, 0, 0);
    const _bind$4 = [];
    return { _0: _tmp$2, _1: new _M0TPB9ArrayViewGRP411moonbitlang5async8internal9coroutine9CoroutineE(_bind$4, 0, 0) };
  }
}
function _M0MPC15deque5Deque27unsafe__make__and__blit__toGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, allocate_len, dst_offset) {
  if (self.len !== 0) {
    const _bind$3 = _M0MPC15deque5Deque9as__viewsGRP411moonbitlang5async8internal9coroutine9CoroutineE(self);
    const _front = _bind$3._0;
    const _back = _bind$3._1;
    const dst = _M0MPB18UninitializedArray23make__and__blit_2einnerGRP411moonbitlang5async8internal9coroutine9CoroutineE(self.buf, allocate_len, _front.end - _front.start | 0, _front.start, dst_offset);
    _M0MPB18UninitializedArray12unsafe__blitGRP411moonbitlang5async8internal9coroutine9CoroutineE(dst, dst_offset + (_front.end - _front.start | 0) | 0, self.buf, _back.start, _back.end - _back.start | 0);
    return dst;
  } else {
    return new Array(allocate_len);
  }
}
function _M0MPC15deque5Deque5DequeGRPC35async8internal9coroutine9CoroutineE(arr, capacity) {
  const len = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = len;
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? (_capacity > len ? _capacity : len) : $panic("capacity must be non-negative");
  }
  const buf = new Array(capacity$2);
  const _bind$3 = arr.end - arr.start | 0;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < _bind$3) {
      const x = arr.buf[arr.start + i | 0];
      if (i >>> 0 < buf.length) {
        buf[i] = x;
      } else {
        $oob();
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TPC15deque5DequeGRPC35async8internal9coroutine9CoroutineE(buf, len, 0);
}
function _M0MPC15deque5Deque7reallocGRP411moonbitlang5async8internal9coroutine9CoroutineE(self) {
  const _p$2 = self.buf;
  const old_cap = _p$2.length;
  const new_cap = old_cap === 0 ? 8 : Math.imul(old_cap, 2) | 0;
  const new_buf = _M0MPC15deque5Deque27unsafe__make__and__blit__toGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, new_cap, 0);
  self.head = 0;
  self.buf = new_buf;
}
function _M0MPC15deque5Deque10push__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, value) {
  const _tmp$2 = self.len;
  const _p$2 = self.buf;
  if (_tmp$2 === _p$2.length) {
    _M0MPC15deque5Deque7reallocGRP411moonbitlang5async8internal9coroutine9CoroutineE(self);
  }
  const _p$3 = self.buf;
  const cap = _p$3.length;
  const _p$4 = self.head + self.len | 0;
  const write_idx = _p$4 >= cap ? _p$4 - cap | 0 : _p$4;
  const _tmp$3 = self.buf;
  if (write_idx >>> 0 < _tmp$3.length) {
    _tmp$3[write_idx] = value;
  } else {
    $oob();
  }
  self.len = self.len + 1 | 0;
}
function _M0MPC15deque5Deque10pop__frontGRP411moonbitlang5async8internal9coroutine9CoroutineE(self) {
  if (self.len > 0) {
    const _tmp$2 = self.buf;
    const _tmp$3 = self.head;
    const value = _tmp$3 >>> 0 < _tmp$2.length ? _tmp$2[_tmp$3] : $oob();
    const _p$2 = self.head + 1 | 0;
    const _p$3 = self.buf;
    const _p$4 = _p$3.length;
    self.head = _p$2 >= _p$4 ? _p$2 - _p$4 | 0 : _p$2;
    self.len = self.len - 1 | 0;
    return value;
  } else {
    return undefined;
  }
}
function _M0FPC13set21calc__grow__threshold(capacity) {
  return (Math.imul(capacity / 16 | 0, 13) | 0) + ((Math.imul(capacity % 16 | 0, 13) | 0) / 16 | 0) | 0;
}
function _M0FPC13set8new__setGRPC35async8internal9coroutine9CoroutineE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind$3 = capacity$2 - 1 | 0;
  const _bind$4 = _M0FPC13set21calc__grow__threshold(capacity$2);
  const _bind$5 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$6 = undefined;
  return new _M0TPC13set3SetGRPC35async8internal9coroutine9CoroutineE(_bind$5, 0, capacity$2, _bind$3, _bind$4, _bind$6, -1);
}
function _M0FPC13set21capacity__for__length(length) {
  if (length <= _M0FPC13set21calc__grow__threshold(1073741824)) {
    let capacity = _M0MPC13int3Int20next__power__of__two(length);
    if (length > _M0FPC13set21calc__grow__threshold(capacity)) {
      capacity = Math.imul(capacity, 2) | 0;
    }
    return capacity;
  } else {
    return $panic("Set capacity overflow");
  }
}
function _M0MPC13set3Set20add__entry__to__tailGRPC35async8internal9coroutine9CoroutineE(self, idx, entry) {
  const _bind$3 = self.tail;
  if (_bind$3 === -1) {
    self.head = entry;
  } else {
    const _tmp$2 = self.entries;
    const _p$2 = _bind$3 >>> 0 < _tmp$2.length ? _tmp$2[_bind$3] : $oob();
    let _tmp$3;
    if (_p$2 === undefined) {
      _tmp$3 = $panic();
    } else {
      const _p$3 = _p$2;
      _tmp$3 = _p$3;
    }
    _tmp$3.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPC13set3Set10set__entryGRPC35async8internal9coroutine9CoroutineE(self, entry, new_idx) {
  const _bind$3 = entry.next;
  if (_bind$3 === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind$3;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPC13set3Set10push__awayGRPC35async8internal9coroutine9CoroutineE(self, idx, entry) {
  let _tmp$2 = entry.psl + 1 | 0;
  let _tmp$3 = idx + 1 & self.capacity_mask;
  let _tmp$4 = entry;
  while (true) {
    const psl = _tmp$2;
    const idx$2 = _tmp$3;
    const entry$2 = _tmp$4;
    const _bind$3 = self.entries[idx$2];
    if (_bind$3 === undefined) {
      entry$2.psl = psl;
      _M0MPC13set3Set10set__entryGRPC35async8internal9coroutine9CoroutineE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind$3;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPC13set3Set10set__entryGRPC35async8internal9coroutine9CoroutineE(self, entry$2, idx$2);
        _tmp$2 = _curr_entry.psl + 1 | 0;
        _tmp$3 = idx$2 + 1 & self.capacity_mask;
        _tmp$4 = _curr_entry;
        continue;
      } else {
        _tmp$2 = psl + 1 | 0;
        _tmp$3 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPC13set3Set20rehash__place__entryGRPC35async8internal9coroutine9CoroutineE(self, outer) {
  const hash = outer.hash;
  let _tmp$2 = 0;
  let _tmp$3 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp$2;
    const idx = _tmp$3;
    const _bind$3 = self.entries[idx];
    if (_bind$3 === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPC13set3Set20add__entry__to__tailGRPC35async8internal9coroutine9CoroutineE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind$3;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPC13set3Set10push__awayGRPC35async8internal9coroutine9CoroutineE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPC13set3Set20add__entry__to__tailGRPC35async8internal9coroutine9CoroutineE(self, idx, outer);
        return undefined;
      } else {
        _tmp$2 = psl + 1 | 0;
        _tmp$3 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPC13set3Set4growGRPC35async8internal9coroutine9CoroutineE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPC13set21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp$2 = old_head;
  while (true) {
    const x = _tmp$2;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPC13set3Set20rehash__place__entryGRPC35async8internal9coroutine9CoroutineE(self, _e);
      _tmp$2 = next_in_chain;
      continue;
    }
  }
}
function _M0MPC13set3Set15add__with__hashGRPC35async8internal9coroutine9CoroutineE(self, key, hash) {
  let idx;
  let psl;
  _L: {
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const psl$2 = _tmp$2;
      const idx$2 = _tmp$3;
      const _bind$3 = self.entries[idx$2];
      if (_bind$3 === undefined) {
        if (self.size >= self.grow_at) {
          _M0MPC13set3Set4growGRPC35async8internal9coroutine9CoroutineE(self);
          _tmp$2 = 0;
          _tmp$3 = hash & self.capacity_mask;
          continue;
        }
        idx = idx$2;
        psl = psl$2;
        break _L;
      } else {
        const _Some = _bind$3;
        const _curr_entry = _Some;
        let _tmp$4;
        if (_curr_entry.hash === hash) {
          const _p$2 = _curr_entry.key;
          _tmp$4 = _p$2.coro_id === key.coro_id;
        } else {
          _tmp$4 = false;
        }
        if (_tmp$4) {
          return undefined;
        }
        if (psl$2 > _curr_entry.psl) {
          if (self.size >= self.grow_at) {
            _M0MPC13set3Set4growGRPC35async8internal9coroutine9CoroutineE(self);
            _tmp$2 = 0;
            _tmp$3 = hash & self.capacity_mask;
            continue;
          }
          _M0MPC13set3Set10push__awayGRPC35async8internal9coroutine9CoroutineE(self, idx$2, _curr_entry);
          idx = idx$2;
          psl = psl$2;
          break _L;
        }
        _tmp$2 = psl$2 + 1 | 0;
        _tmp$3 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  const _bind$3 = self.tail;
  const _bind$4 = undefined;
  const entry = new _M0TPC13set5EntryGRPC35async8internal9coroutine9CoroutineE(_bind$3, _bind$4, psl, hash, key);
  _M0MPC13set3Set20add__entry__to__tailGRPC35async8internal9coroutine9CoroutineE(self, idx, entry);
}
function _M0MPC13set3Set15add__with__hashGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, key, hash) {
  let idx;
  let psl;
  _L: {
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const psl$2 = _tmp$2;
      const idx$2 = _tmp$3;
      const _bind$3 = self.entries[idx$2];
      if (_bind$3 === undefined) {
        if (self.size >= self.grow_at) {
          _M0MPC13set3Set4growGRPC35async8internal9coroutine9CoroutineE(self);
          _tmp$2 = 0;
          _tmp$3 = hash & self.capacity_mask;
          continue;
        }
        idx = idx$2;
        psl = psl$2;
        break _L;
      } else {
        const _Some = _bind$3;
        const _curr_entry = _Some;
        let _tmp$4;
        if (_curr_entry.hash === hash) {
          const _p$2 = _curr_entry.key;
          _tmp$4 = _p$2.coro_id === key.coro_id;
        } else {
          _tmp$4 = false;
        }
        if (_tmp$4) {
          return undefined;
        }
        if (psl$2 > _curr_entry.psl) {
          if (self.size >= self.grow_at) {
            _M0MPC13set3Set4growGRPC35async8internal9coroutine9CoroutineE(self);
            _tmp$2 = 0;
            _tmp$3 = hash & self.capacity_mask;
            continue;
          }
          _M0MPC13set3Set10push__awayGRPC35async8internal9coroutine9CoroutineE(self, idx$2, _curr_entry);
          idx = idx$2;
          psl = psl$2;
          break _L;
        }
        _tmp$2 = psl$2 + 1 | 0;
        _tmp$3 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  const _bind$3 = self.tail;
  const _bind$4 = undefined;
  const entry = new _M0TPC13set5EntryGRP411moonbitlang5async8internal9coroutine9CoroutineE(_bind$3, _bind$4, psl, hash, key);
  _M0MPC13set3Set20add__entry__to__tailGRPC35async8internal9coroutine9CoroutineE(self, idx, entry);
}
function _M0MPC13set3Set6insertGRPC35async8internal9coroutine9CoroutineE(self, key) {
  _M0MPC13set3Set15add__with__hashGRPC35async8internal9coroutine9CoroutineE(self, key, _M0IP016_24default__implPB4Hash4hashGRPC35async8internal9coroutine9CoroutineE(key));
}
function _M0MPC13set3Set6insertGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, key) {
  _M0MPC13set3Set15add__with__hashGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, key, _M0IP016_24default__implPB4Hash4hashGRP411moonbitlang5async8internal9coroutine9CoroutineE(key));
}
function _M0MPC13set3Set3SetGRPC35async8internal9coroutine9CoroutineE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPC13set21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPC13set21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPC13set8new__setGRPC35async8internal9coroutine9CoroutineE(capacity$2);
  const _bind$3 = arr.end - arr.start | 0;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPC13set3Set6insertGRPC35async8internal9coroutine9CoroutineE(m, e);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPC13set3Set3SetGRP411moonbitlang5async8internal9coroutine9CoroutineE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPC13set21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPC13set21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPC13set8new__setGRPC35async8internal9coroutine9CoroutineE(capacity$2);
  const _bind$3 = arr.end - arr.start | 0;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPC13set3Set6insertGRP411moonbitlang5async8internal9coroutine9CoroutineE(m, e);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPC13set3Set13remove__entryGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, entry) {
  const _bind$3 = entry.prev;
  if (_bind$3 === -1) {
    self.head = entry.next;
  } else {
    const _tmp$2 = self.entries;
    const _p$2 = _bind$3 >>> 0 < _tmp$2.length ? _tmp$2[_bind$3] : $oob();
    let _tmp$3;
    if (_p$2 === undefined) {
      _tmp$3 = $panic();
    } else {
      const _p$3 = _p$2;
      _tmp$3 = _p$3;
    }
    _tmp$3.next = entry.next;
  }
  const _bind$4 = entry.next;
  if (_bind$4 === undefined) {
    self.tail = entry.prev;
    return;
  } else {
    const _Some = _bind$4;
    const _next = _Some;
    _next.prev = entry.prev;
    return;
  }
}
function _M0MPC13set3Set11shift__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, idx) {
  let _tmp$2 = idx;
  while (true) {
    const cur = _tmp$2;
    const next = cur + 1 & self.capacity_mask;
    _L: {
      const _bind$3 = self.entries[next];
      if (_bind$3 === undefined) {
        break _L;
      } else {
        const _Some = _bind$3;
        const _x = _Some;
        const _x$2 = _x.psl;
        if (_x$2 === 0) {
          break _L;
        } else {
          _x.psl = _x.psl - 1 | 0;
          _M0MPC13set3Set10set__entryGRPC35async8internal9coroutine9CoroutineE(self, _x, cur);
          _tmp$2 = next;
          continue;
        }
      }
    }
    self.entries[cur] = undefined;
    return;
  }
}
function _M0MPC13set3Set6removeGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, key) {
  const hash = _M0IP016_24default__implPB4Hash4hashGRP411moonbitlang5async8internal9coroutine9CoroutineE(key);
  let _tmp$2 = 0;
  let _tmp$3 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp$2;
    const idx = _tmp$3;
    const _bind$3 = self.entries[idx];
    if (_bind$3 === undefined) {
      return;
    } else {
      const _Some = _bind$3;
      const _entry = _Some;
      let _tmp$4;
      if (_entry.hash === hash) {
        const _p$2 = _entry.key;
        _tmp$4 = _p$2.coro_id === key.coro_id;
      } else {
        _tmp$4 = false;
      }
      if (_tmp$4) {
        _M0MPC13set3Set13remove__entryGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, _entry);
        _M0MPC13set3Set11shift__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, idx);
        self.size = self.size - 1 | 0;
        return;
      }
      if (i > _entry.psl) {
        return;
      }
      _tmp$2 = i + 1 | 0;
      _tmp$3 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPC13set3Set4iterGRP411moonbitlang5async8internal9coroutine9CoroutineE(self) {
  const curr_entry = new _M0TPB8MutLocalGORPC13set5EntryGRP411moonbitlang5async8internal9coroutine9CoroutineEE(self.head);
  const len = self.size;
  const remaining = new _M0TPB8MutLocalGiE(len);
  return _M0MPB4Iter4IterGRP411moonbitlang5async8internal9coroutine9CoroutineE(() => {
    _L: {
      if (remaining.val > 0) {
        const _bind$3 = curr_entry.val;
        if (_bind$3 === undefined) {
          break _L;
        } else {
          const _Some = _bind$3;
          const _x = _Some;
          const _key = _x.key;
          const _next = _x.next;
          curr_entry.val = _next;
          remaining.val = remaining.val - 1 | 0;
          return _key;
        }
      } else {
        break _L;
      }
    }
    return undefined;
  }, len);
}
function _M0IPC35async8internal9coroutine9CoroutinePB4Hash13hash__combine(self, hasher) {
  _M0IPC13int3IntPB4Hash13hash__combine(self.coro_id, hasher);
}
function _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(x) {
  return new _M0TPC13ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(x);
}
function _M0FP411moonbitlang5async8internal9coroutine18current__coroutine() {
  const _p$2 = _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro;
  if (_p$2 === undefined) {
    return $panic();
  } else {
    const _p$3 = _p$2;
    return _p$3;
  }
}
function _M0FP411moonbitlang5async8internal9coroutine29has__immediately__ready__task() {
  const _p$2 = _M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later;
  return !(_p$2.len === 0);
}
function _M0FP411moonbitlang5async8internal9coroutine10reschedule() {
  const _p$2 = _M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later;
  const n = _p$2.len;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < n) {
      const _bind$3 = _M0MPC15deque5Deque10pop__frontGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later);
      if (_bind$3 === undefined) {
        return;
      } else {
        const _Some = _bind$3;
        const _coro = _Some;
        _coro.ready = false;
        const _bind$4 = _coro.state;
        if (_bind$4.$tag === 4) {
          const _Suspend = _bind$4;
          const _cont = _Suspend._0;
          _coro.state = _M0DTP411moonbitlang5async8internal9coroutine5State7Running__;
          const last_coro = _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro;
          _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro = _coro;
          if (_coro.cancelled && !_coro.shielded) {
            _cont(1);
          } else {
            _cont(0);
          }
          _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro = last_coro;
        }
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0IP411moonbitlang5async8internal9coroutine9CoroutinePB4Hash13hash__combine(self, hasher) {
  _M0IPC13int3IntPB4Hash13hash__combine(self.coro_id, hasher);
}
function _M0MP411moonbitlang5async8internal9coroutine9Coroutine4wake(self) {
  if (!self.ready) {
    const _bind$3 = self.state;
    if (_bind$3.$tag === 4) {
      self.ready = true;
      _M0MPC15deque5Deque10push__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later, self);
      return;
    } else {
      return;
    }
  } else {
    return;
  }
}
function _M0MP411moonbitlang5async8internal9coroutine9Coroutine6cancel(self) {
  self.cancelled = true;
  if (!self.shielded) {
    _M0MP411moonbitlang5async8internal9coroutine9Coroutine4wake(self);
    return;
  } else {
    return;
  }
}
function _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancel(_cont) {
  const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro;
  if (_bind$3 === undefined) {
    return $panic();
  } else {
    const _Some = _bind$3;
    const _coro = _Some;
    if (_coro.cancelled && !_coro.shielded) {
      return _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS430;
    }
    const _bind$4 = _coro.state;
    if (_bind$4.$tag === 3) {
      _coro.state = new _M0DTP411moonbitlang5async8internal9coroutine5State7Suspend(_cont);
    } else {
      $panic();
    }
    return undefined;
  }
}
function _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS436(_state) {
  const _State_0 = _state;
  const _cont_param = _State_0._0;
  if (_cont_param === 0) {
    return new _M0DTPC16result6ResultGOuRPB9CancelledE2Ok(undefined);
  } else {
    return new _M0DTPC16result6ResultGOuRPB9CancelledE3Err(_M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled__);
  }
}
function _M0FP411moonbitlang5async8internal9coroutine7suspend(_cont, _err_cont) {
  const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancel((_cont_param) => {
    let _err;
    _L: {
      const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS436(new _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(_cont_param));
      let _bind$5;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _bind$5 = _ok._0;
      } else {
        const _err$2 = _bind$4;
        _err = _err$2._0;
        break _L;
      }
      if (_bind$5 === -1) {
        return;
      } else {
        const _Some = _bind$5;
        const _payload = _Some;
        _cont(_payload);
        return;
      }
    }
    _err_cont(_err);
  });
  if (_bind$3 === undefined) {
    return new _M0DTPC16result6ResultGOuRPB9CancelledE2Ok(-1);
  } else {
    const _Some = _bind$3;
    const _payload = _Some;
    return _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS436(new _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(_payload));
  }
}
function _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS450(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const coro = _State_0._1;
        const _it = _M0MPC13set3Set4iterGRP411moonbitlang5async8internal9coroutine9CoroutineE(coro.downstream);
        while (true) {
          const _bind$3 = _M0MPB4Iter4nextGRP411moonbitlang5async8internal9coroutine9CoroutineE(_it);
          if (_bind$3 === undefined) {
            break;
          } else {
            const _Some = _bind$3;
            const _coro = _Some;
            _M0MP411moonbitlang5async8internal9coroutine9Coroutine4wake(_coro);
            continue;
          }
        }
        return _M0MPC13set3Set6removeGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.all_coros, coro);
      }
      case 1: {
        const _$42$try$47$98 = _state$2;
        const coro$2 = _$42$try$47$98._1;
        const _try_err = _$42$try$47$98._0;
        coro$2.state = new _M0DTP411moonbitlang5async8internal9coroutine5State4Fail(_try_err);
        _tmp$2 = new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__0(undefined, coro$2);
        continue _L;
      }
      case 2: {
        const _State_2 = _state$2;
        const coro$3 = _State_2._1;
        const _bind$3 = coro$3.state;
        if (_bind$3.$tag === 3) {
          coro$3.state = _M0DTP411moonbitlang5async8internal9coroutine5State4Done__;
          _tmp$2 = new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__0(undefined, coro$3);
          continue _L;
        } else {
          _tmp$2 = new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__0(undefined, coro$3);
          continue _L;
        }
      }
      default: {
        const _$42$cancellation_handler$47$101 = _state$2;
        const coro$4 = _$42$cancellation_handler$47$101._1;
        const _err = _$42$cancellation_handler$47$101._0;
        if (_err.$tag === 2) {
          coro$4.state = _M0DTP411moonbitlang5async8internal9coroutine5State9Cancelled__;
          _tmp$2 = new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(undefined, coro$4);
          continue _L;
        } else {
          _tmp$2 = new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27011_2atry_2f98(_err, coro$4);
          continue _L;
        }
      }
    }
  }
}
function _M0FP411moonbitlang5async8internal9coroutine5spawn(f, loc) {
  _M0FP411moonbitlang5async8internal9coroutine9scheduler.coro_id = _M0FP411moonbitlang5async8internal9coroutine9scheduler.coro_id + 1 | 0;
  const _bind$3 = _M0DTP411moonbitlang5async8internal9coroutine5State7Running__;
  const _bind$4 = [];
  const _bind$5 = _M0MPC13set3Set3SetGRP411moonbitlang5async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRP411moonbitlang5async8internal9coroutine9CoroutineE(_bind$4, 0, 0), undefined);
  const _bind$6 = _M0FP411moonbitlang5async8internal9coroutine9scheduler.coro_id;
  const coro = new _M0TP411moonbitlang5async8internal9coroutine9Coroutine(_bind$6, _bind$3, false, false, true, _bind$5, loc);
  const run = (_discard_) => {
    let _err;
    _L: {
      _L$2: {
        const _bind$7 = f((_cont_param) => {
          const _bind$8 = _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS450(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(_cont_param, coro));
          if (_bind$8 === -1) {
            return;
          } else {
            return;
          }
        }, (_cont_param) => {
          const _bind$8 = _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS450(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(_cont_param, coro));
          if (_bind$8 === -1) {
            return;
          } else {
            return;
          }
        });
        let _bind$8;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _bind$8 = _ok._0;
        } else {
          const _err$2 = _bind$7;
          _err = _err$2._0;
          break _L$2;
        }
        if (_bind$8 === -1) {
        } else {
          const _Some = _bind$8;
          const _payload = _Some;
          _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS450(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(_payload, coro));
        }
        break _L;
      }
      _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS450(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(_err, coro));
    }
  };
  coro.state = new _M0DTP411moonbitlang5async8internal9coroutine5State7Suspend(run);
  _M0MPC15deque5Deque10push__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later, coro);
  _M0MPC13set3Set6insertGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.all_coros, coro);
  return coro;
}
function _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS490GuE(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _$42$cancellation_handler$47$167 = _state$2;
        const _err = _$42$cancellation_handler$47$167._0;
        if (_err.$tag === 2) {
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok($panic());
        } else {
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE3Err(_err);
        }
      }
      case 1: {
        const _$42$defer_try$47$162 = _state$2;
        const _defer = _$42$defer_try$47$162._1;
        const _err$2 = _$42$defer_try$47$162._0;
        _defer();
        _tmp$2 = new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_err$2);
        continue _L;
      }
      default: {
        const _State_2 = _state$2;
        const _defer$2 = _State_2._1;
        const _cont_param = _State_2._0;
        _defer$2();
        return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(_cont_param);
      }
    }
  }
}
function _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelGuE(f, _cont, _err_cont) {
  const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro;
  if (_bind$3 === undefined) {
    return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok($panic());
  } else {
    const _Some = _bind$3;
    const _coro = _Some;
    if (_coro.shielded) {
      let _err;
      _L: {
        const _bind$4 = f(_cont, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS490GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_cont_param));
            let _bind$6;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _bind$6 = _ok._0;
            } else {
              const _err$3 = _bind$5;
              _err$2 = _err$3._0;
              break _L$2;
            }
            if (_bind$6 === -1) {
              return;
            } else {
              const _Some$2 = _bind$6;
              const _payload = _Some$2;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err$2);
        });
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$5 === -1) {
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
        } else {
          const _Some$2 = _bind$5;
          const _payload = _Some$2;
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(_payload);
        }
      }
      return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS490GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_err));
    } else {
      _coro.shielded = true;
      const _defer = () => {
        _coro.shielded = false;
      };
      let _err;
      _L: {
        const _bind$4 = f((_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS490GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(_cont_param, _defer));
            let _bind$6;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _bind$6 = _ok._0;
            } else {
              const _err$3 = _bind$5;
              _err$2 = _err$3._0;
              break _L$2;
            }
            if (_bind$6 === -1) {
              return;
            } else {
              const _Some$2 = _bind$6;
              const _payload = _Some$2;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err$2);
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS490GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(_cont_param, _defer));
            let _bind$6;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _bind$6 = _ok._0;
            } else {
              const _err$3 = _bind$5;
              _err$2 = _err$3._0;
              break _L$2;
            }
            if (_bind$6 === -1) {
              return;
            } else {
              const _Some$2 = _bind$6;
              const _payload = _Some$2;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err$2);
        });
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$5 === -1) {
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
        } else {
          const _Some$2 = _bind$5;
          const _payload = _Some$2;
          return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS490GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(_payload, _defer));
        }
      }
      return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS490GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(_err, _defer));
    }
  }
}
function _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS532GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
  if (_state.$tag === 0) {
    const _$42$cancellation_handler$47$176 = _state;
    const _err = _$42$cancellation_handler$47$176._0;
    if (_err.$tag === 2) {
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(_err);
    }
  } else {
    const _State_1 = _state;
    const _cont_param = _State_1._0;
    return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_cont_param));
  }
}
function _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationGRP319moonbit_2dcommunity7rabbita2js5ValueE(f, _cont, _err_cont) {
  let _err;
  _L: {
    const _bind$3 = f((_cont_param) => {
      let _err$2;
      _L$2: {
        const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS532GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param));
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$3 = _bind$4;
          _err$2 = _err$3._0;
          break _L$2;
        }
        if (_bind$5 === undefined) {
          return;
        } else {
          const _Some = _bind$5;
          const _payload = _Some;
          _cont(_payload);
          return;
        }
      }
      _err_cont(_err$2);
    }, (_cont_param) => {
      let _err$2;
      _L$2: {
        const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS532GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176(_cont_param));
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$3 = _bind$4;
          _err$2 = _err$3._0;
          break _L$2;
        }
        if (_bind$5 === undefined) {
          return;
        } else {
          const _Some = _bind$5;
          const _payload = _Some;
          _cont(_payload);
          return;
        }
      }
      _err_cont(_err$2);
    });
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      const _err$2 = _bind$3;
      _err = _err$2._0;
      break _L;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS532GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload));
    } else {
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
    }
  }
  return _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS532GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176(_err));
}
function _M0FP411moonbitlang5async8internal11event__loop10reschedule() {
  const _p$2 = _M0FP411moonbitlang5async8internal9coroutine9scheduler.all_coros;
  if (!(_p$2.size === 0)) {
    _M0FP411moonbitlang5async8internal9coroutine10reschedule();
    if (_M0FP411moonbitlang5async8internal9coroutine29has__immediately__ready__task()) {
      _M0FP411moonbitlang5async8internal11event__loop12set__timeout(0, _M0FP411moonbitlang5async8internal11event__loop10reschedule);
      return;
    } else {
      return;
    }
  } else {
    return;
  }
}
function _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS555GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _$42$defer_try$47$94 = _state$2;
        const _defer = _$42$defer_try$47$94._1;
        const _err = _$42$defer_try$47$94._0;
        _defer();
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(_err);
      }
      case 1: {
        const _State_1 = _state$2;
        const _defer$2 = _State_1._2;
        const waiter = _State_1._1;
        const _bind$3 = waiter.err;
        let _defer_result;
        if (_bind$3 === undefined) {
          _defer_result = _M0MPC16option6Option6unwrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(waiter.ret);
        } else {
          const _Some = _bind$3;
          const _err$2 = _Some;
          _tmp$2 = new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_err$2, _defer$2);
          continue _L;
        }
        _defer$2();
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_defer_result));
      }
      default: {
        const _$42$defer_try$47$95 = _state$2;
        const _defer$3 = _$42$defer_try$47$95._2;
        const controller = _$42$defer_try$47$95._1;
        const _err$2 = _$42$defer_try$47$95._0;
        _M0MP311moonbitlang5async9js__async15AbortController5abort(controller);
        _tmp$2 = new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_err$2, _defer$3);
        continue _L;
      }
    }
  }
}
function _M0MP311moonbitlang5async9js__async7Promise4waitGRP319moonbit_2dcommunity7rabbita2js5ValueE(promise, abort_controller, _cont, _err_cont) {
  const waiter = new _M0TP311moonbitlang5async9js__async13PromiseWaiterGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP411moonbitlang5async8internal9coroutine18current__coroutine(), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, undefined);
  const resolve = (value) => {
    waiter.ret = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(value);
    const _bind$3 = waiter.coro;
    if (_bind$3 === undefined) {
      return;
    } else {
      const _Some = _bind$3;
      const _coro = _Some;
      _M0MP411moonbitlang5async8internal9coroutine9Coroutine4wake(_coro);
      _M0FP411moonbitlang5async8internal11event__loop10reschedule();
      return;
    }
  };
  const reject = (err) => {
    waiter.err = new _M0DTPC15error5Error51moonbitlang_2fasync_2fjs__async_2eJsError_2eJsError(err);
    const _bind$3 = waiter.coro;
    if (_bind$3 === undefined) {
      return;
    } else {
      const _Some = _bind$3;
      const _coro = _Some;
      _M0MP411moonbitlang5async8internal9coroutine9Coroutine4wake(_coro);
      _M0FP411moonbitlang5async8internal11event__loop10reschedule();
      return;
    }
  };
  _M0MP311moonbitlang5async9js__async7JsValue4then(promise, resolve, reject);
  const _defer = () => {
    waiter.coro = undefined;
  };
  if (abort_controller.$tag === 1) {
    const _Some = abort_controller;
    const _controller = _Some._0;
    let _err;
    _L: {
      const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine7suspend((_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS555GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param, waiter, _defer));
          let _tmp$2;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$2 = _ok._0;
          } else {
            const _err$3 = _bind$4;
            _err$2 = _err$3._0;
            break _L$2;
          }
          const _tmp$3 = _tmp$2;
          if (_tmp$3.$tag === 1) {
            const _Some$2 = _tmp$3;
            const _payload = _Some$2._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err$2);
      }, (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS555GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95(_cont_param, _controller, _defer));
          let _tmp$2;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$2 = _ok._0;
          } else {
            const _err$3 = _bind$4;
            _err$2 = _err$3._0;
            break _L$2;
          }
          const _tmp$3 = _tmp$2;
          if (_tmp$3.$tag === 1) {
            const _Some$2 = _tmp$3;
            const _payload = _Some$2._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err$2);
      });
      let _bind$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _bind$4 = _ok._0;
      } else {
        const _err$2 = _bind$3;
        _err = _err$2._0;
        break _L;
      }
      if (_bind$4 === -1) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      } else {
        const _Some$2 = _bind$4;
        const _payload = _Some$2;
        return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS555GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload, waiter, _defer));
      }
    }
    return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS555GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95(_err, _controller, _defer));
  } else {
    let _err;
    _L: {
      const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelGuE((_cont$2, _err_cont$2) => _M0FP411moonbitlang5async8internal9coroutine7suspend(_cont$2, _err_cont$2), (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS555GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param, waiter, _defer));
          let _tmp$2;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$2 = _ok._0;
          } else {
            const _err$3 = _bind$4;
            _err$2 = _err$3._0;
            break _L$2;
          }
          const _tmp$3 = _tmp$2;
          if (_tmp$3.$tag === 1) {
            const _Some = _tmp$3;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err$2);
      }, (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS555GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_cont_param, _defer));
          let _tmp$2;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$2 = _ok._0;
          } else {
            const _err$3 = _bind$4;
            _err$2 = _err$3._0;
            break _L$2;
          }
          const _tmp$3 = _tmp$2;
          if (_tmp$3.$tag === 1) {
            const _Some = _tmp$3;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err$2);
      });
      let _bind$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _bind$4 = _ok._0;
      } else {
        const _err$2 = _bind$3;
        _err = _err$2._0;
        break _L;
      }
      if (_bind$4 === -1) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      } else {
        const _Some = _bind$4;
        const _payload = _Some;
        return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS555GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload, waiter, _defer));
      }
    }
    return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS555GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_err, _defer));
  }
}
function _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS621GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _$42$defer_try$47$148 = _state$2;
        const _defer = _$42$defer_try$47$148._1;
        const _err = _$42$defer_try$47$148._0;
        _defer();
        return new _M0DTPC16result6ResultGOuRPC15error5ErrorE3Err(_err);
      }
      case 1: {
        const _State_1 = _state$2;
        const _defer$2 = _State_1._1;
        const _cont_param = _State_1._0;
        _defer$2();
        return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(_cont_param);
      }
      case 2: {
        const _$42$try$47$153 = _state$2;
        const _defer$3 = _$42$try$47$153._2;
        const reject = _$42$try$47$153._1;
        const _try_err = _$42$try$47$153._0;
        if (_try_err.$tag === 2) {
          _tmp$2 = new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE19_2adefer__try_2f148(_try_err, _defer$3);
          continue _L;
        } else {
          _tmp$2 = new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(reject(_M0FP15Error10to__string(_try_err)), _defer$3);
          continue _L;
        }
      }
      default: {
        const _State_3 = _state$2;
        const _defer$4 = _State_3._3;
        const reject$2 = _State_3._2;
        const resolve = _State_3._1;
        const _cont_param$2 = _State_3._0;
        if (_cont_param$2.$tag === 0) {
          _tmp$2 = new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(reject$2(_M0MP311moonbitlang5async9js__async7JsValue12abort__error()), _defer$4);
          continue _L;
        } else {
          const _Some = _cont_param$2;
          const _ret = _Some._0;
          _tmp$2 = new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(resolve(_ret), _defer$4);
          continue _L;
        }
      }
    }
  }
}
function _M0MP311moonbitlang5async9js__async7Promise11from__asyncGRP319moonbit_2dcommunity7rabbita2js5ValueE(f, abort_signal) {
  const promise = _M0MP311moonbitlang5async9js__async7JsValue12new__promise((resolve, reject) => {
    _M0FP411moonbitlang5async8internal9coroutine5spawn((_cont, _err_cont) => {
      const coro = _M0FP411moonbitlang5async8internal9coroutine18current__coroutine();
      const abort_handler = () => {
        _M0MP411moonbitlang5async8internal9coroutine9Coroutine6cancel(coro);
      };
      if (abort_signal.$tag === 1) {
        const _Some = abort_signal;
        const _signal = _Some._0;
        _M0MP311moonbitlang5async9js__async11AbortSignal9on__abort(_signal, abort_handler);
      }
      const _defer = () => {
        if (abort_signal.$tag === 1) {
          const _Some = abort_signal;
          const _signal = _Some._0;
          _M0MP311moonbitlang5async9js__async11AbortSignal23remove__abort__listener(_signal, abort_handler);
          return;
        } else {
          return;
        }
      };
      if (abort_signal.$tag === 1) {
        const _Some = abort_signal;
        const _signal = _Some._0;
        if (_M0MP311moonbitlang5async9js__async11AbortSignal7aborted(_signal)) {
          _M0MP411moonbitlang5async8internal9coroutine9Coroutine6cancel(coro);
        }
      }
      let _err;
      _L: {
        const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationGRP319moonbit_2dcommunity7rabbita2js5ValueE(f, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS621GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3(_cont_param, resolve, reject, _defer));
            let _bind$5;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _bind$5 = _ok._0;
            } else {
              const _err$3 = _bind$4;
              _err$2 = _err$3._0;
              break _L$2;
            }
            if (_bind$5 === -1) {
              return;
            } else {
              const _Some = _bind$5;
              const _payload = _Some;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err$2);
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS621GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153(_cont_param, reject, _defer));
            let _bind$5;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _bind$5 = _ok._0;
            } else {
              const _err$3 = _bind$4;
              _err$2 = _err$3._0;
              break _L$2;
            }
            if (_bind$5 === -1) {
              return;
            } else {
              const _Some = _bind$5;
              const _payload = _Some;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err$2);
        });
        let _bind$4;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _bind$4 = _ok._0;
        } else {
          const _err$2 = _bind$3;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$4 === undefined) {
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
        } else {
          const _Some = _bind$4;
          const _payload = _Some;
          return _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS621GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3(_payload, resolve, reject, _defer));
        }
      }
      return _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS621GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153(_err, reject, _defer));
    }, "src/js_async/js_async.mbt:215:13-239:7@moonbitlang/async");
  });
  _M0FP411moonbitlang5async8internal11event__loop10reschedule();
  return promise;
}
function _M0IP311moonbitlang5async9js__async7JsErrorPB4Show6output(self, logger) {
  const _JsError = self;
  const _value = _JsError._0;
  logger.method_table.method_4(logger.self, { self: _M0MP311moonbitlang5async9js__async7JsValue10to__string(_value), method_table: _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value4castGORP319moonbit_2dcommunity7rabbita2js5ValueE(self) {
  return self;
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value4castGRP319moonbit_2dcommunity7rabbita2js5ValueE(self) {
  return self;
}
function _M0IP319moonbit_2dcommunity7rabbita2js5ValuePB4Show6output(self, logger) {
  logger.method_table.method_0(logger.self, _M0MP319moonbit_2dcommunity7rabbita2js5Value10to__string(self));
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, index) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, index);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(self, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi(self, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuesE(self, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi(self, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuedE(self, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi(self, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuebE(self, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi(self, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value19apply__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi(self, key, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value19apply__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValuebE(self, key, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi(self, key, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(self, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi(self, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js7Error__12wrap_2einnerGORP319moonbit_2dcommunity7rabbita2js5ValueE(op, map_ok) {
  const res = new _M0TPB8MutLocalGRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__EE(new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(_M0MP319moonbit_2dcommunity7rabbita2js5Value9undefined()));
  _M0MP319moonbit_2dcommunity7rabbita2js7Error__9wrap__ffi(op, (v) => {
    res.val = new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(v);
  }, (e) => {
    res.val = new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(new _M0DTPC15error5Error54moonbit_2dcommunity_2frabbita_2fjs_2eError___2eError__(e));
  });
  const _bind$3 = res.val;
  if (_bind$3.$tag === 1) {
    const _Ok = _bind$3;
    const _v = _Ok._0;
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(map_ok(_v));
  } else {
    const _Err = _bind$3;
    const _e = _Err._0;
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(_e);
  }
}
function _M0MP319moonbit_2dcommunity7rabbita2js7Error__12wrap_2einnerGRP319moonbit_2dcommunity7rabbita2js5ValueE(op, map_ok) {
  const res = new _M0TPB8MutLocalGRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__EE(new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(_M0MP319moonbit_2dcommunity7rabbita2js5Value9undefined()));
  _M0MP319moonbit_2dcommunity7rabbita2js7Error__9wrap__ffi(op, (v) => {
    res.val = new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(v);
  }, (e) => {
    res.val = new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(new _M0DTPC15error5Error54moonbit_2dcommunity_2frabbita_2fjs_2eError___2eError__(e));
  });
  const _bind$3 = res.val;
  if (_bind$3.$tag === 1) {
    const _Ok = _bind$3;
    const _v = _Ok._0;
    return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(map_ok(_v));
  } else {
    const _Err = _bind$3;
    const _e = _Err._0;
    return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(_e);
  }
}
function _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGORP319moonbit_2dcommunity7rabbita2js5ValueE(op, map_ok$46$opt) {
  let map_ok;
  if (map_ok$46$opt === undefined) {
    map_ok = _M0MP319moonbit_2dcommunity7rabbita2js5Value4castGORP319moonbit_2dcommunity7rabbita2js5ValueE;
  } else {
    const _Some = map_ok$46$opt;
    map_ok = _Some;
  }
  return _M0MP319moonbit_2dcommunity7rabbita2js7Error__12wrap_2einnerGORP319moonbit_2dcommunity7rabbita2js5ValueE(op, map_ok);
}
function _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(op, map_ok$46$opt) {
  let map_ok;
  if (map_ok$46$opt === undefined) {
    map_ok = _M0MP319moonbit_2dcommunity7rabbita2js5Value4castGRP319moonbit_2dcommunity7rabbita2js5ValueE;
  } else {
    const _Some = map_ok$46$opt;
    map_ok = _Some;
  }
  return _M0MP319moonbit_2dcommunity7rabbita2js7Error__12wrap_2einnerGRP319moonbit_2dcommunity7rabbita2js5ValueE(op, map_ok);
}
function _M0MP319moonbit_2dcommunity7rabbita2js6Object3setGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
}
function _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita2js5ValueE() {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value4null();
}
function _M0MP319moonbit_2dcommunity7rabbita2js7Error__5cause(self) {
  const _Error_ = self;
  const _inner = _Error_._0;
  const cause = _M0MP319moonbit_2dcommunity7rabbita2js7Error__10cause__ffi(_inner);
  return !_M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(cause) ? new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(cause) : _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
}
function _M0IP319moonbit_2dcommunity7rabbita2js7Error__PB4Show6output(self, logger) {
  logger.method_table.method_0(logger.self, "@js.Error: ");
  const _Error_ = self;
  const _inner = _Error_._0;
  _M0MPB6Logger13write__objectGRP319moonbit_2dcommunity7rabbita2js5ValueE(logger, _inner);
  const _bind$3 = _M0MP319moonbit_2dcommunity7rabbita2js7Error__5cause(self);
  if (_bind$3.$tag === 1) {
    const _Some = _bind$3;
    const _cause_inner = _Some._0;
    logger.method_table.method_0(logger.self, "\n  caused by:\n");
    _M0MPB6Logger13write__objectGRP319moonbit_2dcommunity7rabbita2js5ValueE(logger, _cause_inner);
    return;
  } else {
    return;
  }
}
function _M0FP36vectie14moondesk_2dweb6bridge6global(name) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, name);
}
function _M0FP36vectie14moondesk_2dweb6bridge7present(item) {
  return !_M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(item) && !_M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null(item);
}
function _M0FP36vectie14moondesk_2dweb6bridge3get(target, key) {
  return _M0FP36vectie14moondesk_2dweb6bridge7present(target) ? _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(target, key) : _M0FP36vectie14moondesk_2dweb6bridge7missing;
}
function _M0FP36vectie14moondesk_2dweb6bridge3put(target, key, item) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(target, key, item);
  return item;
}
function _M0FP36vectie14moondesk_2dweb6bridge4call(target, name, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value19apply__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(target, name, args);
}
function _M0FP36vectie14moondesk_2dweb6bridge6invoke(target, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(target, args);
}
function _M0FP36vectie14moondesk_2dweb6bridge9construct(target, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(target, args);
}
function _M0FP36vectie14moondesk_2dweb6bridge10method__if(target, name, args) {
  return _M0FP36vectie14moondesk_2dweb6bridge7present(_M0FP36vectie14moondesk_2dweb6bridge3get(target, name)) ? _M0FP36vectie14moondesk_2dweb6bridge4call(target, name, args) : _M0FP36vectie14moondesk_2dweb6bridge7missing;
}
function _M0FP36vectie14moondesk_2dweb6bridge4text(item) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(item) ? item : _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuesE(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [item]);
}
function _M0FP36vectie14moondesk_2dweb6bridge6number(item) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(item) ? item : _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuedE(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), [item]);
}
function _M0FP36vectie14moondesk_2dweb6bridge5truth(item) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool(item) ? item : _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuebE(_M0FP36vectie14moondesk_2dweb6bridge6global("Boolean"), [item]);
}
function _M0FP36vectie14moondesk_2dweb6bridge5equal(a, b) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(a) && _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(b) ? _M0FP36vectie14moondesk_2dweb6bridge6number(a) === _M0FP36vectie14moondesk_2dweb6bridge6number(b) : _M0MP319moonbit_2dcommunity7rabbita2js5Value19apply__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValuebE(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "is", [a, b]);
}
function _M0FP36vectie14moondesk_2dweb6bridge3add(a, b) {
  if (_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(a) || _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(b)) {
    const _p$2 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(a)}${_M0FP36vectie14moondesk_2dweb6bridge4text(b)}`;
    return _p$2;
  } else {
    const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge6number(a) + _M0FP36vectie14moondesk_2dweb6bridge6number(b);
    return _p$2;
  }
}
function _M0FP36vectie14moondesk_2dweb6bridge11alternativeHRPC15error5Error(item, f) {
  return _M0FP36vectie14moondesk_2dweb6bridge5truth(item) ? new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(item) : f();
}
function _M0FP36vectie14moondesk_2dweb6bridge11alternative(item, f) {
  return _M0FP36vectie14moondesk_2dweb6bridge5truth(item) ? item : f();
}
function _M0FP36vectie14moondesk_2dweb6bridge9and__thenHRPC15error5Error(item, f) {
  return _M0FP36vectie14moondesk_2dweb6bridge5truth(item) ? f() : new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(item);
}
function _M0FP36vectie14moondesk_2dweb6bridge9and__then(item, f) {
  return _M0FP36vectie14moondesk_2dweb6bridge5truth(item) ? f() : item;
}
function _M0FP36vectie14moondesk_2dweb6bridge9defaulted(item, f) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(item) ? f() : item;
}
function _M0FP36vectie14moondesk_2dweb6bridge6object(items) {
  const obj = _M0MP319moonbit_2dcommunity7rabbita2js6Object3new();
  const _bind$3 = items.len;
  const _bind$4 = items.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const _foreach_element = _bind$4[_];
      const _k = _foreach_element._0;
      const _v = _foreach_element._1;
      _M0MP319moonbit_2dcommunity7rabbita2js6Object3setGsRP319moonbit_2dcommunity7rabbita2js5ValueE(obj, _k, _v);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return obj;
}
function _M0FP36vectie14moondesk_2dweb6bridge4list(items) {
  return items;
}
function _M0FP36vectie14moondesk_2dweb6bridge7entries(item) {
  const items = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [item]);
  const _p$2 = _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(items, "length");
  if (_p$2 <= 0) {
    return new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE([], 0);
  } else {
    const _p$3 = _M0MPC15array5Array20unsafe__make__uninitGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p$2);
    let _tmp$2 = 0;
    while (true) {
      const _p$4 = _tmp$2;
      if (_p$4 < _p$2) {
        const _p$5 = _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(items, _p$4);
        _p$3.buf[_p$4] = _p$5;
        _tmp$2 = _p$4 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _p$3;
  }
}
function _M0FP36vectie14moondesk_2dweb6bridge6spread(items) {
  return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list(items), "flat", []);
}
function _M0FP36vectie14moondesk_2dweb6bridge7attempt(action) {
  let result;
  let _try_err;
  _L: {
    _L$2: {
      const _bind$3 = _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGORP319moonbit_2dcommunity7rabbita2js5ValueE(() => {
        const _p$2 = action();
        return _p$2;
      }, undefined);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        result = _ok._0;
      } else {
        const _err = _bind$3;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    const _Error_ = _try_err;
    const _cause = _Error_._0;
    return new _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err(_cause);
  }
  return new _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE2Ok(result);
}
function _M0FP36vectie14moondesk_2dweb6bridge7checked(action) {
  return _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(action, undefined);
}
function _M0FP36vectie14moondesk_2dweb6bridge7invalid(error) {
  return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie14moondesk_2dweb6bridge7InvalidE3Err(new _M0DTPC15error5Error52vectie_2fmoondesk_2dweb_2fbridge_2eInvalid_2eInvalid(error));
}
function _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS816(_state) {
  const _State_0 = _state;
  const _cont_param = _State_0._0;
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "0"))) {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "1")));
  } else {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "1"));
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$2));
  }
}
function _M0FP36vectie14moondesk_2dweb6bridge4wait(action, _cont, _err_cont) {
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Promise");
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7checked(action);
  let _tmp$3;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$3 = _ok._0;
  } else {
    return _bind$3;
  }
  const promise = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "resolve", [_tmp$3]);
  const _p$2 = (data) => _M0FP36vectie14moondesk_2dweb6bridge4list([true, data]);
  const _p$3 = (cause) => _M0FP36vectie14moondesk_2dweb6bridge4list([false, cause]);
  const guarded = _M0FP36vectie14moondesk_2dweb6bridge4call(promise, "then", [_p$2, _p$3]);
  const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitGRP319moonbit_2dcommunity7rabbita2js5ValueE(guarded, _M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4None__, (_cont_param) => {
    let _err;
    _L: {
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS816(new _M0DTP36vectie14moondesk_2dweb6bridge42_24vectie_2fmoondesk_2dweb_2fbridge_2ewaitL5StateS2008State__0(_cont_param));
      let _tmp$4;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$4 = _ok._0;
      } else {
        const _err$2 = _bind$5;
        _err = _err$2._0;
        break _L;
      }
      const _tmp$5 = _tmp$4;
      if (_tmp$5.$tag === 1) {
        const _Some = _tmp$5;
        const _payload = _Some._0;
        _cont(_payload);
        return;
      } else {
        return;
      }
    }
    _err_cont(_err);
  }, _err_cont);
  let _tmp$4;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _tmp$4 = _ok._0;
  } else {
    return _bind$4;
  }
  const _tmp$5 = _tmp$4;
  if (_tmp$5.$tag === 1) {
    const _Some = _tmp$5;
    const _payload = _Some._0;
    return _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS816(new _M0DTP36vectie14moondesk_2dweb6bridge42_24vectie_2fmoondesk_2dweb_2fbridge_2ewaitL5StateS2008State__0(_payload));
  } else {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  }
}
function _M0FP36vectie14moondesk_2dweb6bridge6reject(error) {
  return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Promise"), "reject", [error]);
}
function _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS835(_state) {
  const _$42$try$47$151 = _state;
  const _try_err = _$42$try$47$151._0;
  let cause;
  _L: {
    switch (_try_err.$tag) {
      case 2: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(_try_err);
      }
      case 1: {
        const _Error_ = _try_err;
        const _cause = _Error_._0;
        cause = _cause;
        break _L;
      }
      case 3: {
        const _Invalid = _try_err;
        const _cause$2 = _Invalid._0;
        cause = _cause$2;
        break _L;
      }
      default: {
        const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
        const _p$2 = _M0FP15Error10to__string(_try_err);
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6reject(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$2]))));
      }
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6reject(cause)));
}
function _M0FP36vectie14moondesk_2dweb6bridge7promise(action) {
  const _p$2 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncGRP319moonbit_2dcommunity7rabbita2js5ValueE((_cont, _err_cont) => {
    let _err;
    _L: {
      const _bind$3 = action(_cont, (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS835(new _M0DTP36vectie14moondesk_2dweb6bridge45_24vectie_2fmoondesk_2dweb_2fbridge_2epromiseL5StateS21412_2atry_2f151(_cont_param));
          let _tmp$2;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$2 = _ok._0;
          } else {
            const _err$3 = _bind$4;
            _err$2 = _err$3._0;
            break _L$2;
          }
          const _tmp$3 = _tmp$2;
          if (_tmp$3.$tag === 1) {
            const _Some = _tmp$3;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err$2);
      });
      let _tmp$2;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$2 = _ok._0;
      } else {
        const _err$2 = _bind$3;
        _err = _err$2._0;
        break _L;
      }
      const _tmp$3 = _tmp$2;
      if (_tmp$3.$tag === 1) {
        const _Some = _tmp$3;
        const _payload = _Some._0;
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_payload));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS835(new _M0DTP36vectie14moondesk_2dweb6bridge45_24vectie_2fmoondesk_2dweb_2fbridge_2epromiseL5StateS21412_2atry_2f151(_err));
  }, _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None__);
  return _p$2;
}
function _M0FP36vectie14moondesk_2dweb6bridge7compare(a, b, op) {
  if (_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(a) && _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(b)) {
    const order = _M0MPC16string6String16lexical__compare(_M0FP36vectie14moondesk_2dweb6bridge4text(a), _M0FP36vectie14moondesk_2dweb6bridge4text(b));
    switch (op) {
      case "<": {
        return order < 0;
      }
      case ">": {
        return order > 0;
      }
      case "<=": {
        return order <= 0;
      }
      default: {
        return order >= 0;
      }
    }
  } else {
    const x = _M0FP36vectie14moondesk_2dweb6bridge6number(a);
    const y = _M0FP36vectie14moondesk_2dweb6bridge6number(b);
    switch (op) {
      case "<": {
        return x < y;
      }
      case ">": {
        return x > y;
      }
      case "<=": {
        return x <= y;
      }
      default: {
        return x >= y;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(callback, args) {
  return _M0FP36vectie14moondesk_2dweb6bridge7checked(() => _M0FP36vectie14moondesk_2dweb6bridge6invoke(callback, args));
}
function _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS865(_state) {
  if (_state.$tag === 0) {
    const _State_0 = _state;
    const _cont_param = _State_0._0;
    return new _M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(new _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE2Ok(_cont_param));
  } else {
    const _$42$try$47$186 = _state;
    const _try_err = _$42$try$47$186._0;
    switch (_try_err.$tag) {
      case 2: {
        return new _M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE3Err(_try_err);
      }
      case 1: {
        const _Error_ = _try_err;
        const _cause = _Error_._0;
        return new _M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(new _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err(_cause));
      }
      case 3: {
        const _Invalid = _try_err;
        const _cause$2 = _Invalid._0;
        return new _M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(new _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err(_cause$2));
      }
      default: {
        const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
        const _p$2 = _M0FP15Error10to__string(_try_err);
        return new _M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(new _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$2])));
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb6bridge14attempt__async(action, _cont, _err_cont) {
  let _err;
  _L: {
    const _bind$3 = action((_cont_param) => {
      let _err$2;
      _L$2: {
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS865(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS2298State__0(_cont_param));
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$3 = _bind$4;
          _err$2 = _err$3._0;
          break _L$2;
        }
        if (_bind$5 === undefined) {
          return;
        } else {
          const _Some = _bind$5;
          const _payload = _Some;
          _cont(_payload);
          return;
        }
      }
      _err_cont(_err$2);
    }, (_cont_param) => {
      let _err$2;
      _L$2: {
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS865(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS22912_2atry_2f186(_cont_param));
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$3 = _bind$4;
          _err$2 = _err$3._0;
          break _L$2;
        }
        if (_bind$5 === undefined) {
          return;
        } else {
          const _Some = _bind$5;
          const _payload = _Some;
          _cont(_payload);
          return;
        }
      }
      _err_cont(_err$2);
    });
    let _bind$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _bind$4 = _ok._0;
    } else {
      const _err$2 = _bind$3;
      _err = _err$2._0;
      break _L;
    }
    if (_bind$4 === undefined) {
      return new _M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(undefined);
    } else {
      const _Some = _bind$4;
      const _payload = _Some;
      return _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS865(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS2298State__0(_payload));
    }
  }
  return _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS865(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS22912_2atry_2f186(_err));
}
function _M0FP36vectie14moondesk_2dweb6bridge7resolve(item, _cont, _err_cont) {
  return _M0FP36vectie14moondesk_2dweb6bridge4wait(() => item, _cont, _err_cont);
}
function _M0FP36vectie14moondesk_2dweb6bridge13checked__call(target, key, args) {
  return _M0FP36vectie14moondesk_2dweb6bridge7checked(() => _M0FP36vectie14moondesk_2dweb6bridge4call(target, key, args));
}
function _M0FP36vectie14moondesk_2dweb6bridge19checked__method__if(target, key, args) {
  return _M0FP36vectie14moondesk_2dweb6bridge7checked(() => _M0FP36vectie14moondesk_2dweb6bridge10method__if(target, key, args));
}
function _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(target, args) {
  return _M0FP36vectie14moondesk_2dweb6bridge7checked(() => _M0FP36vectie14moondesk_2dweb6bridge9construct(target, args));
}
function _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, name) {
  const host = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "realm");
  if (!_M0FP36vectie14moondesk_2dweb6bridge7present(host)) {
    return _M0FP36vectie14moondesk_2dweb6bridge6global(name);
  }
  if (name === "globalThis") {
    return host;
  }
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Reflect"), "has", [host, name]))) {
    return _M0FP36vectie14moondesk_2dweb6bridge3get(host, name);
  }
  return _M0FP36vectie14moondesk_2dweb6bridge6global(name);
}
function _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS906(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_response = _State_0._3;
      const v_branch = _State_0._2;
      const bindings = _State_0._1;
      const _cont_param = _State_0._0;
      const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_response, "ok"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$2, () => {
        const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "id"));
        return _p$3;
      }))) {
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Error"), [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "error"), "message"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "error")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "message")), () => {
          const _p$3 = `Branch ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_branch, "label"))} was not accepted`;
          return _p$3;
        })]);
        let _tmp$3;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$3);
        let _tmp$4;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$4 = _ok._0;
        } else {
          return _bind$4;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$4));
      }
      const object_1150 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Object"), "assign", [object_1150, v_branch]);
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_1150, "id", _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "id"));
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_1150, "status", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "status"), () => {
        const _p$3 = "queued";
        return _p$3;
      }));
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(object_1150));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._4;
      const _cont = _State_1._3;
      const v_branch = _State_1._2;
      const bindings = _State_1._1;
      const _cont_param = _State_1._0;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "json", []);
      let _tmp$3;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$4 = _tmp$3;
      const _p$2 = () => _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$4, "catch", [_p$2]);
      let _tmp$5;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$5 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$5, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$6 = _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS906(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS2768State__0(_cont_param$2, bindings, v_branch, _cont_param));
          let _tmp$6;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$6 = _ok._0;
          } else {
            const _err$2 = _bind$6;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$7 = _tmp$6;
          if (_tmp$7.$tag === 1) {
            const _Some = _tmp$7;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$6;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$6 = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$7 = _tmp$6;
      if (_tmp$7.$tag === 1) {
        const _Some = _tmp$7;
        const _payload = _Some._0;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS2768State__0(_payload, bindings, v_branch, _cont_param);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS907(_state) {
  const _State_0 = _state;
  const v_session = _State_0._2;
  const bindings = _State_0._1;
  const _cont_param = _State_0._0;
  if (_cont_param.$tag === 1) {
    const _Ok = _cont_param;
    const _x = _Ok._0;
    if (_x.$tag === 1) {
      const _Some = _x;
      const _result = _Some._0;
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
    }
  } else {
    const object_2251 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Object"), "assign", [object_2251, v_session]);
    const _p$2 = "Could not refresh this conversation. Its last result is preserved.";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_2251, "refresh_error", _p$2);
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(object_2251));
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS908(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_payload = _State_0._5;
        const v_session = _State_0._4;
        const v_comparison_answer_projection = _State_0._3;
        const v_comparison_session_projection = _State_0._2;
        const bindings = _State_0._1;
        const _cont_param = _State_0._0;
        let v_answer;
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_cont_param)) {
          const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_comparison_answer_projection, [_cont_param]);
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            v_answer = _ok._0;
          } else {
            return _bind$3;
          }
        } else {
          v_answer = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        }
        const object_2094 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Object"), "assign", [object_2094, v_session]);
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Object");
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_comparison_session_projection, [v_payload]);
        let _tmp$4;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$4 = _ok._0;
        } else {
          return _bind$3;
        }
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "assign", [object_2094, _tmp$4]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Object"), "assign", [object_2094, v_answer]);
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_2094, "model", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_answer, "model"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_session, "model")), () => {
          const _p$2 = "";
          return _p$2;
        }));
        const _p$2 = "";
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_2094, "refresh_error", _p$2);
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(object_2094));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._7;
        const _cont = _State_1._6;
        const v_payload$2 = _State_1._5;
        const v_session$2 = _State_1._4;
        const v_comparison_answer_projection$2 = _State_1._3;
        const v_comparison_session_projection$2 = _State_1._2;
        const bindings$2 = _State_1._1;
        const _cont_param$2 = _State_1._0;
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$2, "ok"))) {
          const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$2, "json", []);
          let _tmp$5;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$5 = _ok._0;
          } else {
            return _bind$4;
          }
          const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$5, (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$6 = _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS908(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS3158State__0(_cont_param$3, bindings$2, v_comparison_session_projection$2, v_comparison_answer_projection$2, v_session$2, v_payload$2));
              let _bind$7;
              if (_bind$6.$tag === 1) {
                const _ok = _bind$6;
                _bind$7 = _ok._0;
              } else {
                const _err$2 = _bind$6;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$7 === undefined) {
                return;
              } else {
                const _Some = _bind$7;
                const _payload = _Some;
                _cont(_payload);
                return;
              }
            }
            _err_cont(_err);
          }, _err_cont);
          let _tmp$6;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$6 = _ok._0;
          } else {
            return _bind$5;
          }
          const _tmp$7 = _tmp$6;
          if (_tmp$7.$tag === 1) {
            const _Some = _tmp$7;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS3158State__0(_payload, bindings$2, v_comparison_session_projection$2, v_comparison_answer_projection$2, v_session$2, v_payload$2);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS3158State__0(_M0FP36vectie14moondesk_2dweb6bridge11null__value, bindings$2, v_comparison_session_projection$2, v_comparison_answer_projection$2, v_session$2, v_payload$2);
          continue _L;
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._6;
        const _cont$2 = _State_2._5;
        const v_session$3 = _State_2._4;
        const v_comparison_answer_projection$3 = _State_2._3;
        const v_comparison_session_projection$3 = _State_2._2;
        const bindings$3 = _State_2._1;
        const _cont_param$3 = _State_2._0;
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings$3, "fetch");
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings$3, "encodeURIComponent"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_session$3, "id")]);
        let _tmp$6;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$6 = _ok._0;
        } else {
          return _bind$4;
        }
        const _p$3 = `/api/mooncode/sessions/${_M0FP36vectie14moondesk_2dweb6bridge4text(_tmp$6)}/task-controls`;
        const _p$4 = "POST";
        const _tmp$7 = { _0: "method", _1: _p$4 };
        const _p$5 = "application/json";
        const _tmp$8 = { _0: "headers", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "Content-Type", _1: _p$5 }], 1)) };
        const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings$3, "JSON");
        const _p$6 = "inspect";
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$9, "stringify", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "action", _1: _p$6 }], 1))]);
        let _tmp$10;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$10 = _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$5, [_p$3, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, _tmp$8, { _0: "body", _1: _tmp$10 }], 3))]);
        let _tmp$11;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$11 = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$11, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$8 = _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS908(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS3158State__1(_cont_param$4, bindings$3, v_comparison_session_projection$3, v_comparison_answer_projection$3, v_session$3, _cont_param$3, _cont$2, _err_cont$2));
            let _bind$9;
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              _bind$9 = _ok._0;
            } else {
              const _err$2 = _bind$8;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$9 === undefined) {
              return;
            } else {
              const _Some = _bind$9;
              const _payload = _Some;
              _cont$2(_payload);
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$12;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$12 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$13 = _tmp$12;
        if (_tmp$13.$tag === 1) {
          const _Some = _tmp$13;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS3158State__1(_payload, bindings$3, v_comparison_session_projection$3, v_comparison_answer_projection$3, v_session$3, _cont_param$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      default: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._6;
        const _cont$3 = _State_3._5;
        const v_session$4 = _State_3._4;
        const v_comparison_answer_projection$4 = _State_3._3;
        const v_comparison_session_projection$4 = _State_3._2;
        const bindings$4 = _State_3._1;
        const _cont_param$4 = _State_3._0;
        const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$4, "ok"));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$7)) {
          const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings$4, "Error");
          const _p$8 = `Conversation unavailable (${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$4, "status"))})`;
          const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$14, [_p$8]);
          let _tmp$15;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _tmp$15 = _ok._0;
          } else {
            return _bind$8;
          }
          const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$15);
          let _tmp$16;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _tmp$16 = _ok._0;
          } else {
            return _bind$9;
          }
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$16));
        }
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$4, "json", []);
        let _tmp$14;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$14 = _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$14, (_cont_param$5) => {
          let _err;
          _L$2: {
            const _bind$10 = _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS908(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS3158State__2(_cont_param$5, bindings$4, v_comparison_session_projection$4, v_comparison_answer_projection$4, v_session$4, _cont$3, _err_cont$3));
            let _bind$11;
            if (_bind$10.$tag === 1) {
              const _ok = _bind$10;
              _bind$11 = _ok._0;
            } else {
              const _err$2 = _bind$10;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$11 === undefined) {
              return;
            } else {
              const _Some = _bind$11;
              const _payload = _Some;
              _cont$3(_payload);
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$15;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$15 = _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$16 = _tmp$15;
        if (_tmp$16.$tag === 1) {
          const _Some = _tmp$16;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS3158State__2(_payload, bindings$4, v_comparison_session_projection$4, v_comparison_answer_projection$4, v_session$4, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS909(_state) {
  const _State_0 = _state;
  const v_sessions = _State_0._2;
  const bindings = _State_0._1;
  const _cont_param = _State_0._0;
  const v_comparison_session_projection = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "comparisonSessionProjection");
  const v_comparison_answer_projection = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "comparisonAnswerProjection");
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Promise");
  const _p$2 = (v_session) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "fetch");
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "encodeURIComponent"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_session, "id")]);
      let _tmp$4;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$4 = _ok._0;
      } else {
        return _bind$4;
      }
      const _p$3 = `/api/mooncode/sessions/${_M0FP36vectie14moondesk_2dweb6bridge4text(_tmp$4)}?format=compact`;
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [_p$3]);
      let _tmp$5;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$5 = _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$5, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$7 = _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS908(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS3158State__3(_cont_param$2, bindings, v_comparison_session_projection, v_comparison_answer_projection, v_session, _cont$2, _err_cont$2));
          let _bind$8;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _bind$8 = _ok._0;
          } else {
            const _err$2 = _bind$7;
            _err = _err$2._0;
            break _L;
          }
          if (_bind$8 === undefined) {
            return;
          } else {
            const _Some = _bind$8;
            const _payload = _Some;
            _cont$2(_payload);
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$6;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$6 = _ok._0;
      } else {
        return _bind$6;
      }
      const _tmp$7 = _tmp$6;
      if (_tmp$7.$tag === 1) {
        const _Some = _tmp$7;
        const _payload = _Some._0;
        return _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS908(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS3158State__3(_payload, bindings, v_comparison_session_projection, v_comparison_answer_projection, v_session, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }, (_cont_param$2) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS907(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS3118State__0(_cont_param$2, bindings, v_session));
        let _tmp$3;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$3 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _bind$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _bind$4 = _ok._0;
    } else {
      return _bind$3;
    }
    if (_bind$4 === undefined) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _Some = _bind$4;
      const _payload = _Some;
      return _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS907(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS3118State__0(_payload, bindings, v_session));
    }
  });
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_sessions, "map", [_p$2]);
  let _tmp$3;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$3 = _ok._0;
  } else {
    return _bind$3;
  }
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$2, "all", [_tmp$3]);
  let _tmp$4;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _tmp$4 = _ok._0;
  } else {
    return _bind$4;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$4));
}
function _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS910(_state) {
  const _State_0 = _state;
  const v_failed = _State_0._2;
  const v_sessions = _State_0._1;
  const _p$2 = (v_a, v_b) => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_a, "label"), "localeCompare", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_b, "label")]);
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_sessions, "sort", [_p$2]);
  let _tmp$2;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$2 = _ok._0;
  } else {
    return _bind$3;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "sessions", _1: _tmp$2 }, { _0: "failed_branches", _1: v_failed }], 2))));
}
function _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS911(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._8;
      const _cont = _State_1._7;
      const v_branch = _State_1._6;
      const v_save = _State_1._5;
      const v_failed = _State_1._4;
      const v_sessions = _State_1._3;
      const v_progress = _State_1._2;
      const bindings = _State_1._1;
      const _cont_param = _State_1._0;
      if (_cont_param.$tag === 1) {
        const _Ok = _cont_param;
        const _x = _Ok._0;
        if (_x.$tag === 1) {
          const _Some = _x;
          const _result = _Some._0;
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
        }
      } else {
        const _Err = _cont_param;
        const _failure = _Err._0;
        const object_2656 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Object"), "assign", [object_2656, v_branch]);
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "String"), [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_failure, "message"), () => _failure)]);
        let _tmp$3;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_2656, "error", _tmp$3);
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_failed, "push", [object_2656]);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
      }
      const v_snapshot = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "sessions", _1: _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Array"), "from", [v_sessions])])) }, { _0: "failed_branches", _1: _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Array"), "from", [v_failed])])) }], 2));
      const _tmp$3 = v_save.val;
      const _p$2 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_progress, [v_snapshot]);
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "then", [_p$2]);
      let _tmp$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$4 = _ok._0;
      } else {
        return _bind$3;
      }
      v_save.val = _tmp$4;
      v_save.val;
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(v_save.val, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$5 = _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS911(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS4128State__0(_cont_param$2));
          let _tmp$5;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$5 = _ok._0;
          } else {
            const _err$2 = _bind$5;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$6 = _tmp$5;
          if (_tmp$6.$tag === 1) {
            const _Some = _tmp$6;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$5;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$5 = _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$6 = _tmp$5;
      if (_tmp$6.$tag === 1) {
        const _Some = _tmp$6;
        const _payload = _Some._0;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS4128State__0(_payload);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS912(_state) {
  const _State_0 = _state;
  const v_sessions = _State_0._1;
  const _cont_param = _State_0._0;
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_sessions, "push", [_cont_param]);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS913(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_state = _State_0._7;
        const v_tick = _State_0._6;
        const v_comparison = _State_0._5;
        const v_panel = _State_0._4;
        const v_comparison_needs_refresh = _State_0._3;
        const v_comparisons = _State_0._2;
        const bindings = _State_0._1;
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_comparisons.val, "get", [v_panel]);
        let _tmp$3;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, v_state);
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge9and__thenHRPC15error5Error(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$2, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_panel, "isConnected")), () => _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_comparison_needs_refresh.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_comparison, "sessions")]));
        let _tmp$4;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$4 = _ok._0;
        } else {
          return _bind$4;
        }
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$4)) {
          const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "setTimeout"), [v_tick.val, 4000]);
          let _tmp$5;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$5 = _ok._0;
          } else {
            return _bind$5;
          }
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "timer", _tmp$5);
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const v_state$2 = _State_1._7;
        const v_tick$2 = _State_1._6;
        const v_comparison$2 = _State_1._5;
        const v_panel$2 = _State_1._4;
        const v_comparison_needs_refresh$2 = _State_1._3;
        const v_comparisons$2 = _State_1._2;
        const bindings$2 = _State_1._1;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS4708State__0(undefined, bindings$2, v_comparisons$2, v_comparison_needs_refresh$2, v_panel$2, v_comparison$2, v_tick$2, v_state$2);
        continue _L;
      }
      case 2: {
        const _State_2 = _state$2;
        const _arg = _State_2._12;
        const _err_cont = _State_2._11;
        const _cont = _State_2._10;
        const v_state$3 = _State_2._9;
        const v_tick$3 = _State_2._8;
        const v_comparison$3 = _State_2._7;
        const v_root = _State_2._6;
        const v_panel$3 = _State_2._5;
        const v_render_comparison_sessions = _State_2._4;
        const v_comparison_needs_refresh$3 = _State_2._3;
        const v_comparisons$3 = _State_2._2;
        const bindings$3 = _State_2._1;
        const _cont_param = _State_2._0;
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg, "assign", [v_comparison$3, _cont_param]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_render_comparison_sessions.val, [v_panel$3, v_root, v_comparison$3]);
        let _tmp$5;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$5 = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$5, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$8 = _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS913(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS4708State__1(_cont_param$2, bindings$3, v_comparisons$3, v_comparison_needs_refresh$3, v_panel$3, v_comparison$3, v_tick$3, v_state$3));
            let _tmp$6;
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              _tmp$6 = _ok._0;
            } else {
              const _err$2 = _bind$8;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$7 = _tmp$6;
            if (_tmp$7.$tag === 1) {
              const _Some = _tmp$7;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$6;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$6 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$7 = _tmp$6;
        if (_tmp$7.$tag === 1) {
          const _Some = _tmp$7;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS4708State__1(_payload, bindings$3, v_comparisons$3, v_comparison_needs_refresh$3, v_panel$3, v_comparison$3, v_tick$3, v_state$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$2 = _State_3._11;
        const _cont$2 = _State_3._10;
        const v_state$4 = _State_3._9;
        const v_tick$4 = _State_3._8;
        const v_comparison$4 = _State_3._7;
        const v_root$2 = _State_3._6;
        const v_panel$4 = _State_3._5;
        const v_render_comparison_sessions$2 = _State_3._4;
        const v_comparison_needs_refresh$4 = _State_3._3;
        const v_comparisons$4 = _State_3._2;
        const bindings$4 = _State_3._1;
        const _cont_param$2 = _State_3._0;
        const v_save_comparison = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$2, "saveComparison");
        const _arg$2 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings$4, "Object");
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_save_comparison, [v_root$2, v_comparison$4]);
        let _tmp$8;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$8 = _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$8, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$10 = _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS913(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS4708State__2(_cont_param$3, bindings$4, v_comparisons$4, v_comparison_needs_refresh$4, v_render_comparison_sessions$2, v_panel$4, v_root$2, v_comparison$4, v_tick$4, v_state$4, _cont$2, _err_cont$2, _arg$2));
            let _tmp$9;
            if (_bind$10.$tag === 1) {
              const _ok = _bind$10;
              _tmp$9 = _ok._0;
            } else {
              const _err$2 = _bind$10;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$10 = _tmp$9;
            if (_tmp$10.$tag === 1) {
              const _Some = _tmp$10;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$9;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$9 = _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$10 = _tmp$9;
        if (_tmp$10.$tag === 1) {
          const _Some = _tmp$10;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS4708State__2(_payload, bindings$4, v_comparisons$4, v_comparison_needs_refresh$4, v_render_comparison_sessions$2, v_panel$4, v_root$2, v_comparison$4, v_tick$4, v_state$4, _cont$2, _err_cont$2, _arg$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_4 = _state$2;
        const _err_cont$3 = _State_4._12;
        const _cont$3 = _State_4._11;
        const v_sessions = _State_4._10;
        const v_state$5 = _State_4._9;
        const v_tick$5 = _State_4._8;
        const v_comparison$5 = _State_4._7;
        const v_root$3 = _State_4._6;
        const v_panel$5 = _State_4._5;
        const v_render_comparison_sessions$3 = _State_4._4;
        const v_comparison_needs_refresh$5 = _State_4._3;
        const v_comparisons$5 = _State_4._2;
        const bindings$5 = _State_4._1;
        const _cont_param$3 = _State_4._0;
        v_sessions.val = _cont_param$3;
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_comparisons$5.val, "get", [v_panel$5]);
        let _tmp$11;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$11 = _ok._0;
        } else {
          return _bind$10;
        }
        const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$11, v_state$5);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$3, () => {
          const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_panel$5, "isConnected"));
          return _p$4;
        }))) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
        }
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings$5, "JSON"), "stringify", [v_sessions.val]);
        let _tmp$12;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$12 = _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$13 = _tmp$12;
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings$5, "JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_comparison$5, "sessions")]);
        let _tmp$14;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$14 = _ok._0;
        } else {
          return _bind$12;
        }
        const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$13, _tmp$14);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$4)) {
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_comparison$5, "sessions", v_sessions.val);
          const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings$5, "Date"), []);
          let _tmp$15;
          if (_bind$13.$tag === 1) {
            const _ok = _bind$13;
            _tmp$15 = _ok._0;
          } else {
            return _bind$13;
          }
          const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$15, "toISOString", []);
          let _tmp$16;
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            _tmp$16 = _ok._0;
          } else {
            return _bind$14;
          }
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_comparison$5, "updated_at", _tmp$16);
          const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "load:./mooncode-compare-evidence-runtime.js"), []), (_cont_param$4) => {
            let _err;
            _L$2: {
              const _bind$16 = _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS913(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS4708State__3(_cont_param$4, bindings$5, v_comparisons$5, v_comparison_needs_refresh$5, v_render_comparison_sessions$3, v_panel$5, v_root$3, v_comparison$5, v_tick$5, v_state$5, _cont$3, _err_cont$3));
              let _tmp$17;
              if (_bind$16.$tag === 1) {
                const _ok = _bind$16;
                _tmp$17 = _ok._0;
              } else {
                const _err$2 = _bind$16;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$18 = _tmp$17;
              if (_tmp$18.$tag === 1) {
                const _Some = _tmp$18;
                const _payload = _Some._0;
                _cont$3(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$3(_err);
          }, _err_cont$3);
          let _tmp$17;
          if (_bind$15.$tag === 1) {
            const _ok = _bind$15;
            _tmp$17 = _ok._0;
          } else {
            return _bind$15;
          }
          const _tmp$18 = _tmp$17;
          if (_tmp$18.$tag === 1) {
            const _Some = _tmp$18;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS4708State__3(_payload, bindings$5, v_comparisons$5, v_comparison_needs_refresh$5, v_render_comparison_sessions$3, v_panel$5, v_root$3, v_comparison$5, v_tick$5, v_state$5, _cont$3, _err_cont$3);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS4708State__0(undefined, bindings$5, v_comparisons$5, v_comparison_needs_refresh$5, v_panel$5, v_comparison$5, v_tick$5, v_state$5);
          continue _L;
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS914(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_session = _State_0._2;
      const v_open_comparison_session = _State_0._1;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_open_comparison_session.val, [v_session]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._9;
      const _cont = _State_1._8;
      const v_session = _State_1._7;
      const v_comparison = _State_1._6;
      const v_root = _State_1._5;
      const v_panel = _State_1._4;
      const v_render_comparison_sessions = _State_1._3;
      const v_open_comparison_session = _State_1._2;
      const bindings = _State_1._1;
      const _cont_param = _State_1._0;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Object"), "assign", [v_comparison, _cont_param]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_render_comparison_sessions.val, [v_panel, v_root, v_comparison]);
      let _tmp$3;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$3 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$3, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$6 = _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS914(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS5688State__0(_cont_param$2, v_open_comparison_session, v_session));
          let _tmp$4;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$4 = _ok._0;
          } else {
            const _err$2 = _bind$6;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$5 = _tmp$4;
          if (_tmp$5.$tag === 1) {
            const _Some = _tmp$5;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$4;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$4 = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$5 = _tmp$4;
      if (_tmp$5.$tag === 1) {
        const _Some = _tmp$5;
        const _payload = _Some._0;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS5688State__0(_payload, v_open_comparison_session, v_session);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS915(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _arg = _State_1._2;
        const v_comparison = _State_1._1;
        const _cont_param = _State_1._0;
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg, "assign", [v_comparison, _cont_param]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS6028State__0(undefined);
        continue _L;
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont = _State_2._9;
        const _cont = _State_2._8;
        const v_retry = _State_2._7;
        const v_problem = _State_2._6;
        const v_failed = _State_2._5;
        const v_save_comparison = _State_2._4;
        const v_comparison$2 = _State_2._3;
        const v_root = _State_2._2;
        const bindings = _State_2._1;
        const _cont_param$2 = _State_2._0;
        if (_cont_param$2.$tag === 1) {
          const _Ok = _cont_param$2;
          const _x = _Ok._0;
          if (_x.$tag === 1) {
            const _Some = _x;
            const _result = _Some._0;
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
          } else {
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS6028State__0(undefined);
            continue _L;
          }
        } else {
          const _Err = _cont_param$2;
          const _failure = _Err._0;
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_failed, "error", _M0FP36vectie14moondesk_2dweb6bridge3get(_failure, "message"));
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_problem, "textContent", _M0FP36vectie14moondesk_2dweb6bridge3get(_failure, "message"));
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_retry, "disabled", false);
          const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Date"), []);
          let _tmp$3;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$3 = _ok._0;
          } else {
            return _bind$4;
          }
          const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "toISOString", []);
          let _tmp$4;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$4 = _ok._0;
          } else {
            return _bind$5;
          }
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_comparison$2, "updated_at", _tmp$4);
          const _arg$2 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Object");
          const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_save_comparison, [v_root, v_comparison$2]);
          let _tmp$5;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$5 = _ok._0;
          } else {
            return _bind$6;
          }
          const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$5, (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$8 = _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS915(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS6028State__1(_cont_param$3, v_comparison$2, _arg$2));
              let _tmp$6;
              if (_bind$8.$tag === 1) {
                const _ok = _bind$8;
                _tmp$6 = _ok._0;
              } else {
                const _err$2 = _bind$8;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$7 = _tmp$6;
              if (_tmp$7.$tag === 1) {
                const _Some = _tmp$7;
                const _payload = _Some._0;
                _cont(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont(_err);
          }, _err_cont);
          let _tmp$6;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$6 = _ok._0;
          } else {
            return _bind$7;
          }
          const _tmp$7 = _tmp$6;
          if (_tmp$7.$tag === 1) {
            const _Some = _tmp$7;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS6028State__1(_payload, v_comparison$2, _arg$2);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS916(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_comparison = _State_0._4;
        const v_root = _State_0._3;
        const v_panel = _State_0._2;
        const v_watch_comparison = _State_0._1;
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_watch_comparison.val, [v_panel, v_root, v_comparison]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
      case 1: {
        const _State_1 = _state$2;
        const _arg = _State_1._8;
        const _err_cont = _State_1._7;
        const _cont = _State_1._6;
        const v_comparison$2 = _State_1._5;
        const v_root$2 = _State_1._4;
        const v_panel$2 = _State_1._3;
        const v_render_comparison_sessions = _State_1._2;
        const v_watch_comparison$2 = _State_1._1;
        const _cont_param = _State_1._0;
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg, "assign", [v_comparison$2, _cont_param]);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_render_comparison_sessions.val, [v_panel$2, v_root$2, v_comparison$2]);
        let _tmp$3;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$3 = _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$3, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$7 = _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS916(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS6068State__0(_cont_param$2, v_watch_comparison$2, v_panel$2, v_root$2, v_comparison$2));
            let _bind$8;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _bind$8 = _ok._0;
            } else {
              const _err$2 = _bind$7;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$8 === undefined) {
              return;
            } else {
              const _Some = _bind$8;
              const _payload = _Some;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$4;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$4 = _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$5 = _tmp$4;
        if (_tmp$5.$tag === 1) {
          const _Some = _tmp$5;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS6068State__0(_payload, v_watch_comparison$2, v_panel$2, v_root$2, v_comparison$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._10;
        const _cont$2 = _State_2._9;
        const v_failed = _State_2._8;
        const v_save_comparison = _State_2._7;
        const v_comparison$3 = _State_2._6;
        const v_root$3 = _State_2._5;
        const v_panel$3 = _State_2._4;
        const v_render_comparison_sessions$2 = _State_2._3;
        const v_watch_comparison$3 = _State_2._2;
        const bindings = _State_2._1;
        const _cont_param$2 = _State_2._0;
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_comparison$3, "sessions"), "push", [_cont_param$2]);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_comparison$3, "sessions");
        const _p$2 = (v_a, v_b) => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_a, "label"), "localeCompare", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_b, "label")]);
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "sort", [_p$2]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_comparison$3, "failed_branches");
        const _p$3 = (v_branch) => {
          const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_branch, "label"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_failed, "label"));
          return _p$4;
        };
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$7, "filter", [_p$3]);
        let _tmp$8;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$8 = _ok._0;
        } else {
          return _bind$9;
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_comparison$3, "failed_branches", _tmp$8);
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Date"), []);
        let _tmp$9;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$9 = _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$9, "toISOString", []);
        let _tmp$10;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$10 = _ok._0;
        } else {
          return _bind$11;
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_comparison$3, "updated_at", _tmp$10);
        const _arg$2 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Object");
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_save_comparison, [v_root$3, v_comparison$3]);
        let _tmp$11;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$11 = _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$11, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$14 = _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS916(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS6068State__1(_cont_param$3, v_watch_comparison$3, v_render_comparison_sessions$2, v_panel$3, v_root$3, v_comparison$3, _cont$2, _err_cont$2, _arg$2));
            let _bind$15;
            if (_bind$14.$tag === 1) {
              const _ok = _bind$14;
              _bind$15 = _ok._0;
            } else {
              const _err$2 = _bind$14;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$15 === undefined) {
              return;
            } else {
              const _Some = _bind$15;
              const _payload = _Some;
              _cont$2(_payload);
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$12;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$12 = _ok._0;
        } else {
          return _bind$13;
        }
        const _tmp$13 = _tmp$12;
        if (_tmp$13.$tag === 1) {
          const _Some = _tmp$13;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS6068State__1(_payload, v_watch_comparison$3, v_render_comparison_sessions$2, v_panel$3, v_root$3, v_comparison$3, _cont$2, _err_cont$2, _arg$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS917(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_comparison = _State_0._5;
      const v_root = _State_0._4;
      const v_panel = _State_0._3;
      const v_render_comparison_sessions = _State_0._2;
      const bindings = _State_0._1;
      const _cont_param = _State_0._0;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Object"), "assign", [v_comparison, _cont_param]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_render_comparison_sessions.val, [v_panel, v_root, v_comparison]);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._8;
      const _cont = _State_1._7;
      const v_save_comparison = _State_1._6;
      const v_comparison = _State_1._5;
      const v_root = _State_1._4;
      const v_panel = _State_1._3;
      const v_render_comparison_sessions = _State_1._2;
      const bindings = _State_1._1;
      const _cont_param = _State_1._0;
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_comparison, "sessions", _cont_param);
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Date"), []);
      let _tmp$3;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "toISOString", []);
      let _tmp$4;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$4 = _ok._0;
      } else {
        return _bind$4;
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_comparison, "updated_at", _tmp$4);
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_save_comparison, [v_root, v_comparison]);
      let _tmp$5;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$5 = _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$5, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$7 = _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS917(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS6948State__0(_cont_param$2, bindings, v_render_comparison_sessions, v_panel, v_root, v_comparison));
          let _tmp$6;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$6 = _ok._0;
          } else {
            const _err$2 = _bind$7;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$7 = _tmp$6;
          if (_tmp$7.$tag === 1) {
            const _Some = _tmp$7;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$6;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$6 = _ok._0;
      } else {
        return _bind$6;
      }
      const _tmp$7 = _tmp$6;
      if (_tmp$7.$tag === 1) {
        const _Some = _tmp$7;
        const _payload = _Some._0;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS6948State__0(_payload, bindings, v_render_comparison_sessions, v_panel, v_root, v_comparison);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS918(_state) {
  const _State_0 = _state;
  const v_comparison = _State_0._9;
  const v_root = _State_0._8;
  const v_panel = _State_0._7;
  const v_render_comparison_sessions = _State_0._6;
  const v_open_comparison_session = _State_0._5;
  const v_watch_comparison = _State_0._4;
  const v_refresh_comparison_sessions = _State_0._3;
  const v_create_comparison_session = _State_0._2;
  const bindings = _State_0._1;
  const _cont_param = _State_0._0;
  const v_save_comparison = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "saveComparison");
  const _p$2 = "[data-developer-compare-results-host]";
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_panel, "querySelector", [_p$2]);
  let _tmp$2;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$2 = _ok._0;
  } else {
    return _bind$3;
  }
  const v_host = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_tmp$2, () => v_panel);
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_host, "replaceChildren", []);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document");
  const _p$3 = "div";
  const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "createElement", [_p$3]);
  let v_results;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    v_results = _ok._0;
  } else {
    return _bind$5;
  }
  const _p$4 = "mooncode-compare-results";
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_results, "className", _p$4);
  const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_results, "dataset");
  const _p$5 = "true";
  _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$4, "developerCompareResults", _p$5);
  const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document");
  const _p$6 = "div";
  const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "createElement", [_p$6]);
  let v_heading;
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    v_heading = _ok._0;
  } else {
    return _bind$6;
  }
  const _p$7 = "mooncode-compare-run-heading";
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_heading, "className", _p$7);
  const _p$8 = "<strong></strong><small></small>";
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_heading, "innerHTML", _p$8);
  const _p$9 = "strong";
  const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_heading, "querySelector", [_p$9]);
  let _tmp$6;
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _tmp$6 = _ok._0;
  } else {
    return _bind$7;
  }
  const _tmp$7 = _tmp$6;
  let _tmp$8;
  const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_comparison, "mode");
  const _p$10 = "models";
  const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$9, _p$10);
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$11)) {
    const _p$12 = "Compare model answers";
    _tmp$8 = _p$12;
  } else {
    const _p$12 = "Compare approaches";
    _tmp$8 = _p$12;
  }
  _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$7, "textContent", _tmp$8);
  const _p$12 = "small";
  const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_heading, "querySelector", [_p$12]);
  let _tmp$10;
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    _tmp$10 = _ok._0;
  } else {
    return _bind$8;
  }
  _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$10, "textContent", _M0FP36vectie14moondesk_2dweb6bridge3get(v_comparison, "goal"));
  const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_results, "append", [v_heading]);
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    _ok._0;
  } else {
    return _bind$9;
  }
  const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge3get(v_comparison, "sessions"));
  const _bind$11 = _bind$10.len;
  const _bind$12 = _bind$10.buf;
  let _tmp$11 = 0;
  while (true) {
    const _ = _tmp$11;
    if (_ < _bind$11) {
      const item_6389 = _bind$12[_];
      const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document");
      const _p$13 = "article";
      const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$12, "createElement", [_p$13]);
      let v_card;
      if (_bind$13.$tag === 1) {
        const _ok = _bind$13;
        v_card = _ok._0;
      } else {
        return _bind$13;
      }
      const _p$14 = "mooncode-compare-result";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_card, "className", _p$14);
      const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document");
      const _p$15 = "strong";
      const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$13, "createElement", [_p$15]);
      let v_title;
      if (_bind$14.$tag === 1) {
        const _ok = _bind$14;
        v_title = _ok._0;
      } else {
        return _bind$14;
      }
      const _p$16 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_6389, "label"))} · ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(item_6389, "model"), () => {
        const _p$17 = "Default model";
        return _p$17;
      }))}`;
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_title, "textContent", _p$16);
      const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document");
      const _p$17 = "small";
      const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$14, "createElement", [_p$17]);
      let v_detail;
      if (_bind$15.$tag === 1) {
        const _ok = _bind$15;
        v_detail = _ok._0;
      } else {
        return _bind$15;
      }
      const _p$18 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_6389, "status"))} · ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(item_6389, "verified_test_count"), () => 0))} checks · ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(item_6389, "pending_diff_count"), () => 0))} changes`;
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_detail, "textContent", _p$18);
      const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document");
      const _p$19 = "pre";
      const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$15, "createElement", [_p$19]);
      let v_answer;
      if (_bind$16.$tag === 1) {
        const _ok = _bind$16;
        v_answer = _ok._0;
      } else {
        return _bind$16;
      }
      const _p$20 = "mooncode-comparison-answer";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_answer, "className", _p$20);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_answer, "textContent", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(item_6389, "answer"), () => {
        const _p$21 = "The answer will appear here as this task progresses.";
        return _p$21;
      }));
      const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document");
      const _p$21 = "small";
      const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$16, "createElement", [_p$21]);
      let v_usage;
      if (_bind$17.$tag === 1) {
        const _ok = _bind$17;
        v_usage = _ok._0;
      } else {
        return _bind$17;
      }
      let _tmp$17;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(item_6389, "usage_measured"))) {
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(item_6389, "input_tokens"), "toLocaleString", []);
        let _tmp$18;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$18 = _ok._0;
        } else {
          return _bind$18;
        }
        const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge4text(_tmp$18);
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(item_6389, "output_tokens"), "toLocaleString", []);
        let _tmp$20;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _tmp$20 = _ok._0;
        } else {
          return _bind$19;
        }
        const _p$22 = `${_tmp$19} input · ${_M0FP36vectie14moondesk_2dweb6bridge4text(_tmp$20)} output tokens`;
        _tmp$17 = _p$22;
      } else {
        const _p$22 = "Usage has not been reported by the provider.";
        _tmp$17 = _p$22;
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_usage, "textContent", _tmp$17);
      const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document");
      const _p$22 = "button";
      const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$18, "createElement", [_p$22]);
      let v_open;
      if (_bind$18.$tag === 1) {
        const _ok = _bind$18;
        v_open = _ok._0;
      } else {
        return _bind$18;
      }
      const _p$23 = "button";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_open, "type", _p$23);
      const _p$24 = "mooncode-developer-terminal-submit";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_open, "className", _p$24);
      const _p$25 = "Open conversation";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_open, "textContent", _p$25);
      const _p$26 = "click";
      const _p$27 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_open_comparison_session.val, [item_6389]);
      const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_open, "addEventListener", [_p$26, _p$27]);
      if (_bind$19.$tag === 1) {
        const _ok = _bind$19;
        _ok._0;
      } else {
        return _bind$19;
      }
      const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document");
      const _p$28 = "button";
      const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$19, "createElement", [_p$28]);
      let v_choose;
      if (_bind$20.$tag === 1) {
        const _ok = _bind$20;
        v_choose = _ok._0;
      } else {
        return _bind$20;
      }
      const _p$29 = "button";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_choose, "type", _p$29);
      const _p$30 = "mooncode-developer-terminal-submit";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_choose, "className", _p$30);
      let _tmp$20;
      const _p$31 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_comparison, "selected_branch"), _M0FP36vectie14moondesk_2dweb6bridge3get(item_6389, "label"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$31)) {
        const _p$32 = "Chosen approach";
        _tmp$20 = _p$32;
      } else {
        const _p$32 = "Continue with this";
        _tmp$20 = _p$32;
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_choose, "textContent", _tmp$20);
      const _p$32 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_comparison, "selected_branch"), _M0FP36vectie14moondesk_2dweb6bridge3get(item_6389, "label"));
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_choose, "disabled", _p$32);
      const _p$33 = "click";
      const _p$34 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_choose, "disabled", true);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_comparison, "selected_branch", _M0FP36vectie14moondesk_2dweb6bridge3get(item_6389, "label"));
        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Date"), []);
        let _tmp$21;
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _tmp$21 = _ok._0;
        } else {
          return _bind$21;
        }
        const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$21, "toISOString", []);
        let _tmp$22;
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _tmp$22 = _ok._0;
        } else {
          return _bind$22;
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_comparison, "selected_at", _tmp$22);
        const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_save_comparison, [v_root, v_comparison]);
        let _tmp$23;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _tmp$23 = _ok._0;
        } else {
          return _bind$23;
        }
        const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$23, (_cont_param$2) => {
          let _err;
          _L: {
            const _bind$25 = _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS914(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS5688State__1(_cont_param$2, bindings, v_open_comparison_session, v_render_comparison_sessions, v_panel, v_root, v_comparison, item_6389, _cont, _err_cont));
            let _tmp$24;
            if (_bind$25.$tag === 1) {
              const _ok = _bind$25;
              _tmp$24 = _ok._0;
            } else {
              const _err$2 = _bind$25;
              _err = _err$2._0;
              break _L;
            }
            const _tmp$25 = _tmp$24;
            if (_tmp$25.$tag === 1) {
              const _Some = _tmp$25;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$24;
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _tmp$24 = _ok._0;
        } else {
          return _bind$24;
        }
        const _tmp$25 = _tmp$24;
        if (_tmp$25.$tag === 1) {
          const _Some = _tmp$25;
          const _payload = _Some._0;
          return _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS914(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS5688State__1(_payload, bindings, v_open_comparison_session, v_render_comparison_sessions, v_panel, v_root, v_comparison, item_6389, _cont, _err_cont));
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      });
      const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_choose, "addEventListener", [_p$33, _p$34]);
      if (_bind$21.$tag === 1) {
        const _ok = _bind$21;
        _ok._0;
      } else {
        return _bind$21;
      }
      const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_card, "append", [v_title, v_detail, v_answer, v_usage, v_open, v_choose]);
      if (_bind$22.$tag === 1) {
        const _ok = _bind$22;
        _ok._0;
      } else {
        return _bind$22;
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(item_6389, "refresh_error"))) {
        const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document");
        const _p$35 = "p";
        const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$21, "createElement", [_p$35]);
        let v_warning;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          v_warning = _ok._0;
        } else {
          return _bind$23;
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_warning, "textContent", _M0FP36vectie14moondesk_2dweb6bridge3get(item_6389, "refresh_error"));
        const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_card, "append", [v_warning]);
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _ok._0;
        } else {
          return _bind$24;
        }
      }
      const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_results, "append", [v_card]);
      if (_bind$23.$tag === 1) {
        const _ok = _bind$23;
        _ok._0;
      } else {
        return _bind$23;
      }
      _tmp$11 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_comparison, "failed_branches"), () => _M0FP36vectie14moondesk_2dweb6bridge4list([])));
  const _bind$14 = _bind$13.len;
  const _bind$15 = _bind$13.buf;
  let _tmp$12 = 0;
  while (true) {
    const _ = _tmp$12;
    if (_ < _bind$14) {
      const item_8518 = _bind$15[_];
      const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document");
      const _p$13 = "article";
      const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$13, "createElement", [_p$13]);
      let v_card;
      if (_bind$16.$tag === 1) {
        const _ok = _bind$16;
        v_card = _ok._0;
      } else {
        return _bind$16;
      }
      const _p$14 = "mooncode-compare-result";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_card, "className", _p$14);
      const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document");
      const _p$15 = "strong";
      const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$14, "createElement", [_p$15]);
      let v_title;
      if (_bind$17.$tag === 1) {
        const _ok = _bind$17;
        v_title = _ok._0;
      } else {
        return _bind$17;
      }
      const _p$16 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_8518, "label"))} · Not started`;
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_title, "textContent", _p$16);
      const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document");
      const _p$17 = "p";
      const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$15, "createElement", [_p$17]);
      let v_problem;
      if (_bind$18.$tag === 1) {
        const _ok = _bind$18;
        v_problem = _ok._0;
      } else {
        return _bind$18;
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_problem, "textContent", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(item_8518, "error"), () => {
        const _p$18 = "This branch has not started.";
        return _p$18;
      }));
      const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document");
      const _p$18 = "button";
      const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$16, "createElement", [_p$18]);
      let v_retry;
      if (_bind$19.$tag === 1) {
        const _ok = _bind$19;
        v_retry = _ok._0;
      } else {
        return _bind$19;
      }
      const _p$19 = "button";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_retry, "type", _p$19);
      const _p$20 = "secondary-button";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_retry, "className", _p$20);
      const _p$21 = `Retry ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_8518, "label"))} only`;
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_retry, "textContent", _p$21);
      const _p$22 = "click";
      const _p$23 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_retry, "disabled", true);
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
          const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_create_comparison_session.val, [v_root, item_8518]);
          let _tmp$17;
          if (_bind$21.$tag === 1) {
            const _ok = _bind$21;
            _tmp$17 = _ok._0;
          } else {
            return _bind$21;
          }
          const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$17, (_cont_param$2) => {
            let _err;
            _L: {
              const _bind$23 = _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS916(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS6068State__2(_cont_param$2, bindings, v_watch_comparison, v_render_comparison_sessions, v_panel, v_root, v_comparison, v_save_comparison, item_8518, _cont$2, _err_cont$2));
              let _bind$24;
              if (_bind$23.$tag === 1) {
                const _ok = _bind$23;
                _bind$24 = _ok._0;
              } else {
                const _err$2 = _bind$23;
                _err = _err$2._0;
                break _L;
              }
              if (_bind$24 === undefined) {
                return;
              } else {
                const _Some = _bind$24;
                const _payload = _Some;
                _cont$2(_payload);
                return;
              }
            }
            _err_cont$2(_err);
          }, _err_cont$2);
          let _tmp$18;
          if (_bind$22.$tag === 1) {
            const _ok = _bind$22;
            _tmp$18 = _ok._0;
          } else {
            return _bind$22;
          }
          const _tmp$19 = _tmp$18;
          if (_tmp$19.$tag === 1) {
            const _Some = _tmp$19;
            const _payload = _Some._0;
            return _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS916(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS6068State__2(_payload, bindings, v_watch_comparison, v_render_comparison_sessions, v_panel, v_root, v_comparison, v_save_comparison, item_8518, _cont$2, _err_cont$2));
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        }, (_cont_param$2) => {
          let _err;
          _L: {
            const _bind$21 = _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS915(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS6028State__2(_cont_param$2, bindings, v_root, v_comparison, v_save_comparison, item_8518, v_problem, v_retry, _cont, _err_cont));
            let _tmp$17;
            if (_bind$21.$tag === 1) {
              const _ok = _bind$21;
              _tmp$17 = _ok._0;
            } else {
              const _err$2 = _bind$21;
              _err = _err$2._0;
              break _L;
            }
            const _tmp$18 = _tmp$17;
            if (_tmp$18.$tag === 1) {
              const _Some = _tmp$18;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _bind$21;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _bind$21 = _ok._0;
        } else {
          return _bind$20;
        }
        if (_bind$21 === undefined) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        } else {
          const _Some = _bind$21;
          const _payload = _Some;
          return _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS915(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS6028State__2(_payload, bindings, v_root, v_comparison, v_save_comparison, item_8518, v_problem, v_retry, _cont, _err_cont));
        }
      });
      const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_retry, "addEventListener", [_p$22, _p$23]);
      if (_bind$20.$tag === 1) {
        const _ok = _bind$20;
        _ok._0;
      } else {
        return _bind$20;
      }
      const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_card, "append", [v_title, v_problem, v_retry]);
      if (_bind$21.$tag === 1) {
        const _ok = _bind$21;
        _ok._0;
      } else {
        return _bind$21;
      }
      const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_results, "append", [v_card]);
      if (_bind$22.$tag === 1) {
        const _ok = _bind$22;
        _ok._0;
      } else {
        return _bind$22;
      }
      _tmp$12 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document");
  const _p$13 = "button";
  const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$13, "createElement", [_p$13]);
  let v_refresh;
  if (_bind$16.$tag === 1) {
    const _ok = _bind$16;
    v_refresh = _ok._0;
  } else {
    return _bind$16;
  }
  const _p$14 = "button";
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_refresh, "type", _p$14);
  const _p$15 = "secondary-button mooncode-compare-refresh";
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_refresh, "className", _p$15);
  const _p$16 = "Refresh branch evidence";
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_refresh, "textContent", _p$16);
  const _p$17 = "click";
  const _p$18 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_refresh, "disabled", true);
    const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_refresh_comparison_sessions.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_comparison, "sessions")]);
    let _tmp$14;
    if (_bind$17.$tag === 1) {
      const _ok = _bind$17;
      _tmp$14 = _ok._0;
    } else {
      return _bind$17;
    }
    const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$14, (_cont_param$2) => {
      let _err;
      _L: {
        const _bind$19 = _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS917(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS6948State__1(_cont_param$2, bindings, v_render_comparison_sessions, v_panel, v_root, v_comparison, v_save_comparison, _cont, _err_cont));
        let _tmp$15;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _tmp$15 = _ok._0;
        } else {
          const _err$2 = _bind$19;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$16 = _tmp$15;
        if (_tmp$16.$tag === 1) {
          const _Some = _tmp$16;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$15;
    if (_bind$18.$tag === 1) {
      const _ok = _bind$18;
      _tmp$15 = _ok._0;
    } else {
      return _bind$18;
    }
    const _tmp$16 = _tmp$15;
    if (_tmp$16.$tag === 1) {
      const _Some = _tmp$16;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS917(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS6948State__1(_payload, bindings, v_render_comparison_sessions, v_panel, v_root, v_comparison, v_save_comparison, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_refresh, "addEventListener", [_p$17, _p$18]);
  if (_bind$17.$tag === 1) {
    const _ok = _bind$17;
    _ok._0;
  } else {
    return _bind$17;
  }
  const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_results, "append", [v_refresh]);
  if (_bind$18.$tag === 1) {
    const _ok = _bind$18;
    _ok._0;
  } else {
    return _bind$18;
  }
  const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_host, "append", [v_results]);
  if (_bind$19.$tag === 1) {
    const _ok = _bind$19;
    _ok._0;
  } else {
    return _bind$19;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS919(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const v_saved = _State_1._5;
        const v_origin = _State_1._4;
        const v_status = _State_1._3;
        const v_panel = _State_1._2;
        const v_watch_comparison = _State_1._1;
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_watch_comparison.val, [v_panel, v_origin, v_saved]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_status)) {
          let _tmp$3;
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_saved, "persistence");
          const _p$2 = "durable";
          const _p$3 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$4, _p$2);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$3)) {
            const _p$4 = "Restored durable comparison and branch evidence.";
            _tmp$3 = _p$4;
          } else {
            const _p$4 = "Restored a local recovery copy; the service receipt is unavailable.";
            _tmp$3 = _p$4;
          }
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_status, "textContent", _tmp$3);
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS7488State__0(undefined);
          continue _L;
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS7488State__0(undefined);
          continue _L;
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont = _State_2._11;
        const _cont = _State_2._10;
        const v_origin$2 = _State_2._9;
        const v_epoch = _State_2._8;
        const v_restore_epoch = _State_2._7;
        const v_status$2 = _State_2._6;
        const v_panel$2 = _State_2._5;
        const v_root = _State_2._4;
        const v_render_comparison_sessions = _State_2._3;
        const v_watch_comparison$2 = _State_2._2;
        const bindings = _State_2._1;
        const _cont_param = _State_2._0;
        const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_epoch, v_restore_epoch.val);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$2, () => {
          const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "dataset"), "workspaceId"), () => {
            const _p$4 = "";
            return _p$4;
          }), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_origin$2, "dataset"), "workspaceId"));
          return _p$3;
        }), () => {
          const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_panel$2, "isConnected"));
          return _p$3;
        }))) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
        }
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge9and__thenHRPC15error5Error(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "id"), () => _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Array"), "isArray", [_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "sessions")]));
        let _tmp$3;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$3 = _ok._0;
        } else {
          return _bind$4;
        }
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$3)) {
          const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_render_comparison_sessions.val, [v_panel$2, v_origin$2, _cont_param]);
          let _tmp$4;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$4 = _ok._0;
          } else {
            return _bind$5;
          }
          const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$4, (_cont_param$2) => {
            let _err;
            _L$2: {
              const _bind$7 = _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS919(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS7488State__1(_cont_param$2, v_watch_comparison$2, v_panel$2, v_status$2, v_origin$2, _cont_param));
              let _tmp$5;
              if (_bind$7.$tag === 1) {
                const _ok = _bind$7;
                _tmp$5 = _ok._0;
              } else {
                const _err$2 = _bind$7;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$6 = _tmp$5;
              if (_tmp$6.$tag === 1) {
                const _Some = _tmp$6;
                const _payload = _Some._0;
                _cont(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont(_err);
          }, _err_cont);
          let _tmp$5;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$5 = _ok._0;
          } else {
            return _bind$6;
          }
          const _tmp$6 = _tmp$5;
          if (_tmp$6.$tag === 1) {
            const _Some = _tmp$6;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS7488State__1(_payload, v_watch_comparison$2, v_panel$2, v_status$2, v_origin$2, _cont_param);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS7488State__0(undefined);
          continue _L;
        }
      }
      default: {
        const _State_3 = _state$2;
        const _err_cont$2 = _State_3._10;
        const _cont$2 = _State_3._9;
        const v_epoch$2 = _State_3._8;
        const v_restore_epoch$2 = _State_3._7;
        const v_status$3 = _State_3._6;
        const v_panel$3 = _State_3._5;
        const v_root$2 = _State_3._4;
        const v_render_comparison_sessions$2 = _State_3._3;
        const v_watch_comparison$3 = _State_3._2;
        const bindings$2 = _State_3._1;
        const _cont_param$2 = _State_3._0;
        const v_load_comparison = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$2, "loadComparison");
        const v_origin$3 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "dataset", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "workspaceId", _1: _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_root$2, "dataset"), "workspaceId"), () => {
          const _p$3 = "";
          return _p$3;
        }) }, { _0: "contextPath", _1: _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_root$2, "dataset"), "contextPath"), () => {
          const _p$3 = "";
          return _p$3;
        }) }], 2)) }], 1));
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_load_comparison, [v_origin$3]);
        let _tmp$4;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$4 = _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$4, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$7 = _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS919(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS7488State__2(_cont_param$3, bindings$2, v_watch_comparison$3, v_render_comparison_sessions$2, v_root$2, v_panel$3, v_status$3, v_restore_epoch$2, v_epoch$2, v_origin$3, _cont$2, _err_cont$2));
            let _tmp$5;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$5 = _ok._0;
            } else {
              const _err$2 = _bind$7;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$6 = _tmp$5;
            if (_tmp$6.$tag === 1) {
              const _Some = _tmp$6;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$5;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$5 = _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$6 = _tmp$5;
        if (_tmp$6.$tag === 1) {
          const _Some = _tmp$6;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS7488State__2(_payload, bindings$2, v_watch_comparison$3, v_render_comparison_sessions$2, v_root$2, v_panel$3, v_status$3, v_restore_epoch$2, v_epoch$2, v_origin$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS920(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$defer_try$47$233 = _state$2;
        const _defer = _$42$defer_try$47$233._1;
        const _err = _$42$defer_try$47$233._0;
        const _bind$3 = _defer();
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(_err);
      }
      default: {
        const _State_2 = _state$2;
        const _defer$2 = _State_2._2;
        const v_status = _State_2._1;
        const _cont_param = _State_2._0;
        let _defer_result;
        if (_cont_param.$tag === 1) {
          const _Ok = _cont_param;
          const _x = _Ok._0;
          if (_x.$tag === 1) {
            const _Some = _x;
            const _result = _Some._0;
            const _bind$4 = _defer$2();
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _ok._0;
            } else {
              return _bind$4;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
          }
        } else {
          const _Err = _cont_param;
          const _failure = _Err._0;
          const _p$2 = `Comparison could not start: ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_failure, "message"), () => _failure))}`;
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_status, "textContent", _p$2);
        }
        const _bind$4 = _defer$2();
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS8088State__0(_defer_result);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS921(_state) {
  const _State_0 = _state;
  const v_comparison = _State_0._1;
  const _cont_param = _State_0._0;
  v_comparison.val = _cont_param;
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS922(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_comparison = _State_0._9;
        const v_origin = _State_0._8;
        const v_save_draft = _State_0._7;
        const v_status = _State_0._6;
        const v_approach_b = _State_0._5;
        const v_approach_a = _State_0._4;
        const v_goal = _State_0._3;
        const v_panel = _State_0._2;
        const v_watch_comparison = _State_0._1;
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_watch_comparison.val, [v_panel, v_origin, v_comparison.val]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        let _tmp$3;
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_comparison.val, "failed_branches"), "length"))) {
          const _p$2 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_comparison.val, "sessions"), "length"))} of 2 conversations started. Accepted conversations are preserved; retry only the failed branch below.`;
          _tmp$3 = _p$2;
        } else {
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_comparison.val, "persistence");
          const _p$2 = "durable";
          const _p$3 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$4, _p$2);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$3)) {
            const _p$4 = "Both conversations are saved. Answers update automatically; continue with your choice when ready.";
            _tmp$3 = _p$4;
          } else {
            const _p$4 = `Both branches started, but only a local recovery copy was saved: ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_comparison.val, "persistence_error"), () => {
              const _p$5 = "service unavailable";
              return _p$5;
            }))}`;
            _tmp$3 = _p$4;
          }
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_status, "textContent", _tmp$3);
        const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_comparison.val, "failed_branches"), "length"));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$2)) {
          const _p$3 = "";
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_goal, "value", _p$3);
          const _p$4 = "";
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_approach_a, "value", _p$4);
          const _p$5 = "";
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_approach_b, "value", _p$5);
          const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_save_draft, []);
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _ok._0;
          } else {
            return _bind$4;
          }
        }
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._13;
        const _cont = _State_1._12;
        const v_comparison$2 = _State_1._11;
        const v_origin$2 = _State_1._10;
        const v_save_draft$2 = _State_1._9;
        const v_status$2 = _State_1._8;
        const v_approach_b$2 = _State_1._7;
        const v_approach_a$2 = _State_1._6;
        const v_goal$2 = _State_1._5;
        const v_panel$2 = _State_1._4;
        const v_root = _State_1._3;
        const v_render_comparison_sessions = _State_1._2;
        const v_watch_comparison$2 = _State_1._1;
        const _cont_param = _State_1._0;
        v_comparison$2.val = _cont_param;
        const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "dataset"), "workspaceId"), () => {
          const _p$4 = "";
          return _p$4;
        }), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_origin$2, "dataset"), "workspaceId"));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$3)) {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
        }
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_render_comparison_sessions.val, [v_panel$2, v_origin$2, v_comparison$2.val]);
        let _tmp$4;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$4 = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$4, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$6 = _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS922(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS8138State__0(_cont_param$2, v_watch_comparison$2, v_panel$2, v_goal$2, v_approach_a$2, v_approach_b$2, v_status$2, v_save_draft$2, v_origin$2, v_comparison$2));
            let _bind$7;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _bind$7 = _ok._0;
            } else {
              const _err$2 = _bind$6;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$7 === undefined) {
              return;
            } else {
              const _Some = _bind$7;
              const _payload = _Some;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$5;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$5 = _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$6 = _tmp$5;
        if (_tmp$6.$tag === 1) {
          const _Some = _tmp$6;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS8138State__0(_payload, v_watch_comparison$2, v_panel$2, v_goal$2, v_approach_a$2, v_approach_b$2, v_status$2, v_save_draft$2, v_origin$2, v_comparison$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._15;
        const _cont$2 = _State_2._14;
        const v_comparison$3 = _State_2._13;
        const v_origin$3 = _State_2._12;
        const v_save_comparison = _State_2._11;
        const v_save_draft$3 = _State_2._10;
        const v_status$3 = _State_2._9;
        const v_approach_b$3 = _State_2._8;
        const v_approach_a$3 = _State_2._7;
        const v_goal$3 = _State_2._6;
        const v_panel$3 = _State_2._5;
        const v_root$2 = _State_2._4;
        const v_render_comparison_sessions$2 = _State_2._3;
        const v_watch_comparison$3 = _State_2._2;
        const bindings = _State_2._1;
        const _cont_param$2 = _State_2._0;
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Object"), "assign", [v_comparison$3.val, _cont_param$2]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$7 = v_comparison$3.val;
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Date"), []);
        let _tmp$8;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$8 = _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$8, "toISOString", []);
        let _tmp$9;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$9 = _ok._0;
        } else {
          return _bind$8;
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$7, "updated_at", _tmp$9);
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_save_comparison, [v_origin$3, v_comparison$3.val]);
        let _tmp$10;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$10 = _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$10, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$11 = _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS922(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS8138State__1(_cont_param$3, v_watch_comparison$3, v_render_comparison_sessions$2, v_root$2, v_panel$3, v_goal$3, v_approach_a$3, v_approach_b$3, v_status$3, v_save_draft$3, v_origin$3, v_comparison$3, _cont$2, _err_cont$2));
            let _bind$12;
            if (_bind$11.$tag === 1) {
              const _ok = _bind$11;
              _bind$12 = _ok._0;
            } else {
              const _err$2 = _bind$11;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$12 === undefined) {
              return;
            } else {
              const _Some = _bind$12;
              const _payload = _Some;
              _cont$2(_payload);
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$11;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$11 = _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$12 = _tmp$11;
        if (_tmp$12.$tag === 1) {
          const _Some = _tmp$12;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS8138State__1(_payload, v_watch_comparison$3, v_render_comparison_sessions$2, v_root$2, v_panel$3, v_goal$3, v_approach_a$3, v_approach_b$3, v_status$3, v_save_draft$3, v_origin$3, v_comparison$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._18;
        const _cont$3 = _State_3._17;
        const v_comparison$4 = _State_3._16;
        const v_branches = _State_3._15;
        const v_origin$4 = _State_3._14;
        const v_save_comparison$2 = _State_3._13;
        const v_save_draft$4 = _State_3._12;
        const v_status$4 = _State_3._11;
        const v_approach_b$4 = _State_3._10;
        const v_approach_a$4 = _State_3._9;
        const v_goal$4 = _State_3._8;
        const v_panel$4 = _State_3._7;
        const v_root$3 = _State_3._6;
        const v_render_comparison_sessions$3 = _State_3._5;
        const v_watch_comparison$4 = _State_3._4;
        const v_start_comparison_branches = _State_3._3;
        const v_create_comparison_session = _State_3._2;
        const bindings$2 = _State_3._1;
        const _cont_param$3 = _State_3._0;
        v_comparison$4.val = _cont_param$3;
        const _tmp$13 = v_start_comparison_branches.val;
        const _p$4 = (v_branch) => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_create_comparison_session.val, [v_origin$4, v_branch]);
        const _p$5 = (v_progress) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$4, _err_cont$4) => {
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_comparison$4.val, "sessions", _M0FP36vectie14moondesk_2dweb6bridge3get(v_progress, "sessions"));
          const _tmp$14 = v_comparison$4.val;
          const _p$6 = (v_branch) => {
            const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_progress, "sessions");
            const _p$7 = (v_session) => {
              const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_session, "label"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_branch, "label"));
              return _p$8;
            };
            const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$15, "some", [_p$7]));
            return _p$8;
          };
          const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_branches, "filter", [_p$6]);
          let _tmp$15;
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _tmp$15 = _ok._0;
          } else {
            return _bind$11;
          }
          const _tmp$16 = _tmp$15;
          const _p$7 = (v_branch) => {
            const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_progress, "failed_branches");
            const _p$8 = (v_failed) => {
              const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_failed, "label"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_branch, "label"));
              return _p$9;
            };
            return _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$17, "find", [_p$8]), () => {
              const object_20170 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
              _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings$2, "Object"), "assign", [object_20170, v_branch]);
              const _p$9 = "Waiting for start response…";
              _M0FP36vectie14moondesk_2dweb6bridge3put(object_20170, "error", _p$9);
              return object_20170;
            });
          };
          const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$16, "map", [_p$7]);
          let _tmp$17;
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _tmp$17 = _ok._0;
          } else {
            return _bind$12;
          }
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$14, "failed_branches", _tmp$17);
          const _tmp$18 = v_comparison$4.val;
          const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings$2, "Date"), []);
          let _tmp$19;
          if (_bind$13.$tag === 1) {
            const _ok = _bind$13;
            _tmp$19 = _ok._0;
          } else {
            return _bind$13;
          }
          const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$19, "toISOString", []);
          let _tmp$20;
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            _tmp$20 = _ok._0;
          } else {
            return _bind$14;
          }
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$18, "updated_at", _tmp$20);
          const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_save_comparison$2, [v_origin$4, v_comparison$4.val]);
          let _tmp$21;
          if (_bind$15.$tag === 1) {
            const _ok = _bind$15;
            _tmp$21 = _ok._0;
          } else {
            return _bind$15;
          }
          const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$21, (_cont_param$4) => {
            let _err;
            _L$2: {
              const _bind$17 = _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS921(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS8208State__0(_cont_param$4, v_comparison$4));
              let _tmp$22;
              if (_bind$17.$tag === 1) {
                const _ok = _bind$17;
                _tmp$22 = _ok._0;
              } else {
                const _err$2 = _bind$17;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$23 = _tmp$22;
              if (_tmp$23.$tag === 1) {
                const _Some = _tmp$23;
                const _payload = _Some._0;
                _cont$4(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$4(_err);
          }, _err_cont$4);
          let _tmp$22;
          if (_bind$16.$tag === 1) {
            const _ok = _bind$16;
            _tmp$22 = _ok._0;
          } else {
            return _bind$16;
          }
          const _tmp$23 = _tmp$22;
          if (_tmp$23.$tag === 1) {
            const _Some = _tmp$23;
            const _payload = _Some._0;
            return _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS921(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS8208State__0(_payload, v_comparison$4));
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        });
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$13, [v_branches, _p$4, _p$5]);
        let _tmp$14;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$14 = _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$14, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$13 = _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS922(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS8138State__2(_cont_param$4, bindings$2, v_watch_comparison$4, v_render_comparison_sessions$3, v_root$3, v_panel$4, v_goal$4, v_approach_a$4, v_approach_b$4, v_status$4, v_save_draft$4, v_save_comparison$2, v_origin$4, v_comparison$4, _cont$3, _err_cont$3));
            let _bind$14;
            if (_bind$13.$tag === 1) {
              const _ok = _bind$13;
              _bind$14 = _ok._0;
            } else {
              const _err$2 = _bind$13;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$14 === undefined) {
              return;
            } else {
              const _Some = _bind$14;
              const _payload = _Some;
              _cont$3(_payload);
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$15;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$15 = _ok._0;
        } else {
          return _bind$12;
        }
        const _tmp$16 = _tmp$15;
        if (_tmp$16.$tag === 1) {
          const _Some = _tmp$16;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS8138State__2(_payload, bindings$2, v_watch_comparison$4, v_render_comparison_sessions$3, v_root$3, v_panel$4, v_goal$4, v_approach_a$4, v_approach_b$4, v_status$4, v_save_draft$4, v_save_comparison$2, v_origin$4, v_comparison$4, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._21;
        const _cont$4 = _State_4._20;
        const v_origin$5 = _State_4._19;
        const v_save_comparison$3 = _State_4._18;
        const v_configure_comparison_branches = _State_4._17;
        const v_moon_code_comparison_branches = _State_4._16;
        const v_save_draft$5 = _State_4._15;
        const v_model_b = _State_4._14;
        const v_model_a = _State_4._13;
        const v_mode = _State_4._12;
        const v_status$5 = _State_4._11;
        const v_approach_b$5 = _State_4._10;
        const v_approach_a$5 = _State_4._9;
        const v_goal$5 = _State_4._8;
        const v_panel$5 = _State_4._7;
        const v_root$4 = _State_4._6;
        const v_render_comparison_sessions$4 = _State_4._5;
        const v_watch_comparison$5 = _State_4._4;
        const v_start_comparison_branches$2 = _State_4._3;
        const v_create_comparison_session$2 = _State_4._2;
        const bindings$3 = _State_4._1;
        const _cont_param$4 = _State_4._0;
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_moon_code_comparison_branches, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_goal$5, "value"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_approach_a$5, "value"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_approach_b$5, "value"), _cont_param$4]);
        let _tmp$17;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$17 = _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_configure_comparison_branches, [_tmp$17, _M0FP36vectie14moondesk_2dweb6bridge3get(v_mode, "value"), _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(v_model_a, "value"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_model_b, "value")]), _M0FP36vectie14moondesk_2dweb6bridge3get(v_goal$5, "value")]);
        let _tmp$18;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$18 = _ok._0;
        } else {
          return _bind$14;
        }
        const _tmp$19 = _tmp$18;
        const _p$6 = (v_branch) => {
          const object_19003 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings$3, "Object"), "assign", [object_19003, v_branch]);
          const _p$7 = `compare-${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_branch, "label"), "toLowerCase", []))}-${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge10method__if(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings$3, "globalThis"), "crypto"), "randomUUID", []), () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings$3, "Date"), "now", [])))}`;
          _M0FP36vectie14moondesk_2dweb6bridge3put(object_19003, "client_turn_id", _p$7);
          return object_19003;
        };
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$19, "map", [_p$6]);
        let v_branches$2;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          v_branches$2 = _ok._0;
        } else {
          return _bind$15;
        }
        const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_branches$2, "length"));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$7)) {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
        }
        let _tmp$20;
        const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_mode, "value");
        const _p$8 = "models";
        const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$21, _p$8);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$9)) {
          const _p$10 = "Asking both models…";
          _tmp$20 = _p$10;
        } else {
          const _p$10 = "Starting two isolated MoonCode branches…";
          _tmp$20 = _p$10;
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_status$5, "textContent", _tmp$20);
        const object_19301 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        const _p$10 = "moondesk.mooncode_comparison.v1";
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_19301, "contract", _p$10);
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings$3, "Object"), "assign", [object_19301, _cont_param$4]);
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_goal$5, "value"), "trim", []);
        let _tmp$22;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$22 = _ok._0;
        } else {
          return _bind$16;
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_19301, "goal", _tmp$22);
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_19301, "mode", _M0FP36vectie14moondesk_2dweb6bridge3get(v_mode, "value"));
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_19301, "sessions", _M0FP36vectie14moondesk_2dweb6bridge4list([]));
        const _p$11 = (v_branch) => {
          const object_19507 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings$3, "Object"), "assign", [object_19507, v_branch]);
          const _p$12 = "Not started yet";
          _M0FP36vectie14moondesk_2dweb6bridge3put(object_19507, "error", _p$12);
          return object_19507;
        };
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_branches$2, "map", [_p$11]);
        let _tmp$23;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _tmp$23 = _ok._0;
        } else {
          return _bind$17;
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_19301, "failed_branches", _tmp$23);
        const _p$12 = "";
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_19301, "selected_branch", _p$12);
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings$3, "Date"), []);
        let _tmp$24;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$24 = _ok._0;
        } else {
          return _bind$18;
        }
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$24, "toISOString", []);
        let _tmp$25;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _tmp$25 = _ok._0;
        } else {
          return _bind$19;
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_19301, "created_at", _tmp$25);
        const v_comparison$5 = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(object_19301);
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_save_comparison$3, [v_origin$5, v_comparison$5.val]);
        let _tmp$26;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _tmp$26 = _ok._0;
        } else {
          return _bind$20;
        }
        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$26, (_cont_param$5) => {
          let _err;
          _L$2: {
            const _bind$22 = _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS922(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS8138State__3(_cont_param$5, bindings$3, v_create_comparison_session$2, v_start_comparison_branches$2, v_watch_comparison$5, v_render_comparison_sessions$4, v_root$4, v_panel$5, v_goal$5, v_approach_a$5, v_approach_b$5, v_status$5, v_save_draft$5, v_save_comparison$3, v_origin$5, v_branches$2, v_comparison$5, _cont$4, _err_cont$4));
            let _bind$23;
            if (_bind$22.$tag === 1) {
              const _ok = _bind$22;
              _bind$23 = _ok._0;
            } else {
              const _err$2 = _bind$22;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$23 === undefined) {
              return;
            } else {
              const _Some = _bind$23;
              const _payload = _Some;
              _cont$4(_payload);
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$27;
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _tmp$27 = _ok._0;
        } else {
          return _bind$21;
        }
        const _tmp$28 = _tmp$27;
        if (_tmp$28.$tag === 1) {
          const _Some = _tmp$28;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS8138State__3(_payload, bindings$3, v_create_comparison_session$2, v_start_comparison_branches$2, v_watch_comparison$5, v_render_comparison_sessions$4, v_root$4, v_panel$5, v_goal$5, v_approach_a$5, v_approach_b$5, v_status$5, v_save_draft$5, v_save_comparison$3, v_origin$5, v_branches$2, v_comparison$5, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      default: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._17;
        const _cont$5 = _State_5._16;
        const v_save_draft$6 = _State_5._15;
        const v_model_b$2 = _State_5._14;
        const v_model_a$2 = _State_5._13;
        const v_mode$2 = _State_5._12;
        const v_status$6 = _State_5._11;
        const v_approach_b$6 = _State_5._10;
        const v_approach_a$6 = _State_5._9;
        const v_goal$6 = _State_5._8;
        const v_panel$6 = _State_5._7;
        const v_root$5 = _State_5._6;
        const v_render_comparison_sessions$5 = _State_5._5;
        const v_watch_comparison$6 = _State_5._4;
        const v_start_comparison_branches$3 = _State_5._3;
        const v_create_comparison_session$3 = _State_5._2;
        const bindings$4 = _State_5._1;
        const _cont_param$5 = _State_5._0;
        const v_comparison_request_identity = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$5, "comparisonRequestIdentity");
        const v_moon_code_comparison_branches$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$5, "moonCodeComparisonBranches");
        const v_configure_comparison_branches$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$5, "configureComparisonBranches");
        const v_save_comparison$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$5, "saveComparison");
        const v_origin$6 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "dataset", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "workspaceId", _1: _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_root$5, "dataset"), "workspaceId"), () => {
          const _p$13 = "";
          return _p$13;
        }) }, { _0: "contextPath", _1: _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_root$5, "dataset"), "contextPath"), () => {
          const _p$13 = "";
          return _p$13;
        }) }], 2)) }], 1));
        const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_comparison_request_identity, [v_origin$6, _M0FP36vectie14moondesk_2dweb6bridge3get(v_goal$6, "value")]);
        let _tmp$29;
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _tmp$29 = _ok._0;
        } else {
          return _bind$22;
        }
        const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$29, (_cont_param$6) => {
          let _err;
          _L$2: {
            const _bind$24 = _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS922(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS8138State__4(_cont_param$6, bindings$4, v_create_comparison_session$3, v_start_comparison_branches$3, v_watch_comparison$6, v_render_comparison_sessions$5, v_root$5, v_panel$6, v_goal$6, v_approach_a$6, v_approach_b$6, v_status$6, v_mode$2, v_model_a$2, v_model_b$2, v_save_draft$6, v_moon_code_comparison_branches$2, v_configure_comparison_branches$2, v_save_comparison$4, v_origin$6, _cont$5, _err_cont$5));
            let _bind$25;
            if (_bind$24.$tag === 1) {
              const _ok = _bind$24;
              _bind$25 = _ok._0;
            } else {
              const _err$2 = _bind$24;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$25 === undefined) {
              return;
            } else {
              const _Some = _bind$25;
              const _payload = _Some;
              _cont$5(_payload);
              return;
            }
          }
          _err_cont$5(_err);
        }, _err_cont$5);
        let _tmp$30;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _tmp$30 = _ok._0;
        } else {
          return _bind$23;
        }
        const _tmp$31 = _tmp$30;
        if (_tmp$31.$tag === 1) {
          const _Some = _tmp$31;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS8138State__4(_payload, bindings$4, v_create_comparison_session$3, v_start_comparison_branches$3, v_watch_comparison$6, v_render_comparison_sessions$5, v_root$5, v_panel$6, v_goal$6, v_approach_a$6, v_approach_b$6, v_status$6, v_mode$2, v_model_a$2, v_model_b$2, v_save_draft$6, v_moon_code_comparison_branches$2, v_configure_comparison_branches$2, v_save_comparison$4, v_origin$6, _cont$5, _err_cont$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initialize(bindings) {
  const v_create_comparison_session = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_refresh_comparison_sessions = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_start_comparison_branches = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_comparisons = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_comparison_needs_refresh = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_watch_comparison = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_open_comparison_session = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_open_moon_code_compare_from = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_render_comparison_sessions = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_install_moon_code_compare = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _p$2 = (v_root, v_branch) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "fetch");
    const _p$3 = "/api/mooncode/sessions";
    const _p$4 = "POST";
    const _tmp$3 = { _0: "method", _1: _p$4 };
    const _p$5 = "application/json";
    const _tmp$4 = { _0: "headers", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "content-type", _1: _p$5 }], 1)) };
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "JSON");
    const object_212 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _p$6 = "prompt";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_212, "action", _p$6);
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_212, "workspace_id", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "dataset"), "workspaceId"), () => {
      const _p$7 = "";
      return _p$7;
    }));
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_212, "title", _M0FP36vectie14moondesk_2dweb6bridge3get(v_branch, "title"));
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_212, "message", _M0FP36vectie14moondesk_2dweb6bridge3get(v_branch, "prompt"));
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_212, "model", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_branch, "model"), () => {
      const _p$7 = "";
      return _p$7;
    }));
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Object"), "assign", [object_212, _M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_branch, "task_intent")) ? _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "task_intent", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_branch, "task_intent") }], 1)) : _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0))]);
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge11alternativeHRPC15error5Error(_M0FP36vectie14moondesk_2dweb6bridge3get(v_branch, "client_turn_id"), () => {
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_branch, "label"), "toLowerCase", []);
      let _tmp$6;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$6 = _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge4text(_tmp$6);
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge19checked__method__if(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "globalThis"), "crypto"), "randomUUID", []);
      let _tmp$8;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$8 = _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge11alternativeHRPC15error5Error(_tmp$8, () => _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Date"), "now", []));
      let _tmp$9;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$9 = _ok._0;
      } else {
        return _bind$6;
      }
      const _p$7 = `compare-${_tmp$7}-${_M0FP36vectie14moondesk_2dweb6bridge4text(_tmp$9)}`;
      return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_p$7);
    });
    let _tmp$6;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$6 = _ok._0;
    } else {
      return _bind$3;
    }
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_212, "client_turn_id", _tmp$6);
    const _p$7 = "high";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_212, "planner_reasoning_effort", _p$7);
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_212, "context_path", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "dataset"), "contextPath"), () => {
      const _p$8 = "";
      return _p$8;
    }));
    const _p$8 = "moondesk.mooncode_comparison_branch.v1";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_212, "comparison", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "contract", _1: _p$8 }, { _0: "comparison_id", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_branch, "comparison_id") }, { _0: "baseline_request_digest", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_branch, "baseline_request_digest") }, { _0: "branch", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_branch, "label") }], 4)));
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "stringify", [object_212]);
    let _tmp$7;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$7 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$2, [_p$3, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, { _0: "body", _1: _tmp$7 }], 3))]);
    let _tmp$8;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$8 = _ok._0;
    } else {
      return _bind$5;
    }
    const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$8, (_cont_param) => {
      let _err;
      _L: {
        const _bind$7 = _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS906(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS2768State__1(_cont_param, bindings, v_branch, _cont, _err_cont));
        let _tmp$9;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$9 = _ok._0;
        } else {
          const _err$2 = _bind$7;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$10 = _tmp$9;
        if (_tmp$10.$tag === 1) {
          const _Some = _tmp$10;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$9;
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _tmp$9 = _ok._0;
    } else {
      return _bind$6;
    }
    const _tmp$10 = _tmp$9;
    if (_tmp$10.$tag === 1) {
      const _Some = _tmp$10;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS906(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS2768State__1(_payload, bindings, v_branch, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_create_comparison_session.val = _p$2;
  const _p$3 = (v_sessions) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "load:./mooncode-compare-evidence-runtime.js"), []), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS909(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS3068State__0(_cont_param, bindings, v_sessions));
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$3 = _tmp$2;
        if (_tmp$3.$tag === 1) {
          const _Some = _tmp$3;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS909(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS3068State__0(_payload, bindings, v_sessions));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_refresh_comparison_sessions.val = _p$3;
  const _p$4 = (v_branches, v_create, arg_2) => {
    const v_progress = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_2, () => {
      const _p$5 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing)));
      return _p$5;
    });
    return _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
      const v_sessions = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
      const v_failed = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Promise"), "resolve", []);
      let _tmp$2;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$2 = _ok._0;
      } else {
        return _bind$3;
      }
      const v_save = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_tmp$2);
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Promise");
      const _p$5 = (v_branch) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$3, _err_cont$3) => {
          const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_create, [v_branch]);
          let _tmp$4;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$4 = _ok._0;
          } else {
            return _bind$5;
          }
          const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$4, (_cont_param) => {
            let _err;
            _L: {
              const _bind$7 = _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS912(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS4168State__0(_cont_param, v_sessions));
              let _bind$8;
              if (_bind$7.$tag === 1) {
                const _ok = _bind$7;
                _bind$8 = _ok._0;
              } else {
                const _err$2 = _bind$7;
                _err = _err$2._0;
                break _L;
              }
              if (_bind$8 === undefined) {
                return;
              } else {
                const _Some = _bind$8;
                const _payload = _Some;
                _cont$3(_payload);
                return;
              }
            }
            _err_cont$3(_err);
          }, _err_cont$3);
          let _tmp$5;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$5 = _ok._0;
          } else {
            return _bind$6;
          }
          const _tmp$6 = _tmp$5;
          if (_tmp$6.$tag === 1) {
            const _Some = _tmp$6;
            const _payload = _Some._0;
            return _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS912(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS4168State__0(_payload, v_sessions));
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        }, (_cont_param) => {
          let _err;
          _L: {
            const _bind$5 = _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS911(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS4128State__1(_cont_param, bindings, v_progress, v_sessions, v_failed, v_save, v_branch, _cont$2, _err_cont$2));
            let _tmp$4;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$4 = _ok._0;
            } else {
              const _err$2 = _bind$5;
              _err = _err$2._0;
              break _L;
            }
            const _tmp$5 = _tmp$4;
            if (_tmp$5.$tag === 1) {
              const _Some = _tmp$5;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          return _bind$4;
        }
        if (_bind$5 === undefined) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        } else {
          const _Some = _bind$5;
          const _payload = _Some;
          return _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS911(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS4128State__1(_payload, bindings, v_progress, v_sessions, v_failed, v_save, v_branch, _cont$2, _err_cont$2));
        }
      });
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_branches, "map", [_p$5]);
      let _tmp$4;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$4 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "all", [_tmp$4]);
      let _tmp$5;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$5 = _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$5, (_cont_param) => {
        let _err;
        _L: {
          const _bind$7 = _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS910(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS4088State__0(_cont_param, v_sessions, v_failed));
          let _tmp$6;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$6 = _ok._0;
          } else {
            const _err$2 = _bind$7;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$7 = _tmp$6;
          if (_tmp$7.$tag === 1) {
            const _Some = _tmp$7;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$6;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$6 = _ok._0;
      } else {
        return _bind$6;
      }
      const _tmp$7 = _tmp$6;
      if (_tmp$7.$tag === 1) {
        const _Some = _tmp$7;
        const _payload = _Some._0;
        return _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS910(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS4088State__0(_payload, v_sessions, v_failed));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
  };
  v_start_comparison_branches.val = _p$4;
  const _p$5 = (v_sessions) => {
    const _p$6 = (v_session) => {
      const v_status = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      v_status.val = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_session, "turn_status"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_session, "status"));
      const _p$7 = "completed";
      const _p$8 = "done";
      const _p$9 = "failed";
      const _p$10 = "cancelled";
      const _p$11 = "stopped";
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$7, _p$8, _p$9, _p$10, _p$11]), "includes", [v_status.val]))) {
        return false;
      }
      const _tmp$2 = v_status.val;
      const _p$12 = "idle";
      const _p$13 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$12);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$13, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_session, "answer")))) {
        return false;
      }
      return true;
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(v_sessions, "some", [_p$6]);
  };
  v_comparison_needs_refresh.val = _p$5;
  const _p$6 = (v_panel, v_root, v_comparison) => {
    const v_tick = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_previous = _M0FP36vectie14moondesk_2dweb6bridge4call(v_comparisons.val, "get", [v_panel]);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_previous, "timer"))) {
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "clearTimeout"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_previous, "timer")]);
    }
    const v_state = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "comparison", _1: v_comparison }, { _0: "timer", _1: _M0FP36vectie14moondesk_2dweb6bridge11null__value }], 2));
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_comparisons.val, "set", [v_panel, v_state]);
    const _p$7 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
      const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_panel, "isConnected"));
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge11alternativeHRPC15error5Error(_p$8, () => {
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_comparisons.val, "get", [v_panel]);
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          return _bind$4;
        }
        const _p$9 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, v_state);
        return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_p$9);
      });
      let _tmp$2;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$2 = _ok._0;
      } else {
        return _bind$3;
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$2)) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document"), "visibilityState");
      const _p$9 = "hidden";
      const _p$10 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$9);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$10)) {
        const v_sessions = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_refresh_comparison_sessions.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_comparison, "sessions")]);
        let _tmp$4;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$4 = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$4, (_cont_param) => {
          let _err;
          _L: {
            const _bind$6 = _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS913(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS4708State__4(_cont_param, bindings, v_comparisons, v_comparison_needs_refresh, v_render_comparison_sessions, v_panel, v_root, v_comparison, v_tick, v_state, v_sessions, _cont, _err_cont));
            let _tmp$5;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$5 = _ok._0;
            } else {
              const _err$2 = _bind$6;
              _err = _err$2._0;
              break _L;
            }
            const _tmp$6 = _tmp$5;
            if (_tmp$6.$tag === 1) {
              const _Some = _tmp$6;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$5;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$5 = _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$6 = _tmp$5;
        if (_tmp$6.$tag === 1) {
          const _Some = _tmp$6;
          const _payload = _Some._0;
          return _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS913(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS4708State__4(_payload, bindings, v_comparisons, v_comparison_needs_refresh, v_render_comparison_sessions, v_panel, v_root, v_comparison, v_tick, v_state, v_sessions, _cont, _err_cont));
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      } else {
        return _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS913(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS4708State__0(undefined, bindings, v_comparisons, v_comparison_needs_refresh, v_panel, v_comparison, v_tick, v_state));
      }
    });
    v_tick.val = _p$7;
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "timer", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "setTimeout"), [v_tick.val, 1500]));
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_watch_comparison.val = _p$6;
  const _p$7 = (v_session) => {
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "window");
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "CustomEvent");
    const _p$8 = "moondesk:open-code-session";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$3, [_p$8, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "detail", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "sessionId", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_session, "id") }], 1)) }], 1))])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_open_comparison_session.val = _p$7;
  const _p$8 = (v_root, v_action) => {
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Array");
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document");
    const _p$9 = "[data-testid=\"mooncode-message\"]";
    const v_messages = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "from", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "querySelectorAll", [_p$9])]);
    const _p$10 = "[data-testid=\"mooncode-message\"]";
    const v_current_index = _M0FP36vectie14moondesk_2dweb6bridge4call(v_messages, "indexOf", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_action, "closest", [_p$10])]);
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(v_messages, "slice", [0, _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Math"), "max", [0, v_current_index])]), "reverse", []);
    const _p$11 = (v_message) => {
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_message, "dataset"), "role");
      const _p$12 = "user";
      const _p$13 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$5, _p$12);
      return _p$13;
    };
    const v_prior = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "find", [_p$11]);
    const _p$12 = ".mooncode-message-body";
    const v_goal = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge10method__if(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge10method__if(v_prior, "querySelector", [_p$12]), "textContent"), "trim", []), () => {
      const _p$13 = "Try a materially different implementation for the current result.";
      return _p$13;
    });
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_root, "open", true);
    const _p$13 = "[data-testid=\"mooncode-center\"]";
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "closest", [_p$13]);
    const _p$14 = "button[data-workbench-view=\"compare\"]";
    _M0FP36vectie14moondesk_2dweb6bridge10method__if(_M0FP36vectie14moondesk_2dweb6bridge10method__if(_tmp$5, "querySelector", [_p$14]), "click", []);
    const _p$15 = "[data-developer-tool-tab=\"compare\"]";
    _M0FP36vectie14moondesk_2dweb6bridge10method__if(_M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "querySelector", [_p$15]), "click", []);
    const _p$16 = "[data-developer-compare-goal]";
    const v_field = _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "querySelector", [_p$16]);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "HTMLTextAreaElement"), "prototype"), "isPrototypeOf", [v_field]))) {
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_field, "value", v_goal);
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Event");
      const _p$17 = "input";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_field, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$6, [_p$17, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "bubbles", _1: true }], 1))])]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_field, "focus", []);
    } else {
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_root, "__mooncodeCompareDraft", v_goal);
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_open_moon_code_compare_from.val = _p$8;
  const _p$9 = (v_panel, v_root, v_comparison) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "load:./mooncode-compare-evidence-runtime.js"), []), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS918(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS5638State__0(_cont_param, bindings, v_create_comparison_session, v_refresh_comparison_sessions, v_watch_comparison, v_open_comparison_session, v_render_comparison_sessions, v_panel, v_root, v_comparison));
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$3 = _tmp$2;
        if (_tmp$3.$tag === 1) {
          const _Some = _tmp$3;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS918(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS5638State__0(_payload, bindings, v_create_comparison_session, v_refresh_comparison_sessions, v_watch_comparison, v_open_comparison_session, v_render_comparison_sessions, v_panel, v_root, v_comparison));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_render_comparison_sessions.val = _p$9;
  const _p$10 = (v_root) => {
    const v_observer = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _p$11 = "[data-developer-tool-panel=\"compare\"]";
    const v_panel = _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "querySelector", [_p$11]);
    const _p$12 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "HTMLElement"), "prototype"), "isPrototypeOf", [v_panel]));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$12)) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_panel, "dataset"), "comparisonRuntimeInstalled");
    const _p$13 = "true";
    const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$13);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$14)) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_panel, "dataset");
    const _p$15 = "true";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "comparisonRuntimeInstalled", _p$15);
    const _p$16 = "[data-developer-compare-form]";
    const _p$17 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_panel, "querySelector", [_p$16]));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$17)) {
      const _p$18 = "\n    <form class=\"mooncode-compare-form\" data-developer-compare-form=\"true\">\n      <label>Goal<textarea data-developer-compare-goal required placeholder=\"What should both approaches accomplish?\"></textarea></label>\n      <div class=\"mooncode-compare-branches\">\n        <label>Approach A<textarea data-developer-compare-a placeholder=\"Direct implementation, library choice, or route A\"></textarea></label>\n        <label>Approach B<textarea data-developer-compare-b placeholder=\"Alternative implementation, library choice, or route B\"></textarea></label>\n      </div>\n      <button class=\"mooncode-developer-terminal-submit\" type=\"submit\">Run isolated comparison</button>\n      <p class=\"mooncode-developer-tool-footnote\" data-testid=\"mooncode-developer-compare-status\" role=\"status\" aria-live=\"polite\"></p>\n    </form><div class=\"mooncode-compare-results-host\" data-developer-compare-results-host=\"true\"></div>";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_panel, "innerHTML", _p$18);
    }
    const _p$18 = "[data-developer-compare-form]";
    const v_form = _M0FP36vectie14moondesk_2dweb6bridge4call(v_panel, "querySelector", [_p$18]);
    const _p$19 = "[data-developer-compare-goal]";
    const v_goal = _M0FP36vectie14moondesk_2dweb6bridge4call(v_panel, "querySelector", [_p$19]);
    const _p$20 = "[data-developer-compare-a]";
    const v_approach_a = _M0FP36vectie14moondesk_2dweb6bridge4call(v_panel, "querySelector", [_p$20]);
    const _p$21 = "[data-developer-compare-b]";
    const v_approach_b = _M0FP36vectie14moondesk_2dweb6bridge4call(v_panel, "querySelector", [_p$21]);
    const _p$22 = "[data-testid=\"mooncode-developer-compare-status\"]";
    const v_status = _M0FP36vectie14moondesk_2dweb6bridge4call(v_panel, "querySelector", [_p$22]);
    const _p$23 = "[data-testid=\"mooncode-developer-compare-submit\"], button[type=\"submit\"]";
    const v_submit = _M0FP36vectie14moondesk_2dweb6bridge10method__if(v_form, "querySelector", [_p$23]);
    const _p$24 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "HTMLFormElement"), "prototype"), "isPrototypeOf", [v_form]));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$24, () => {
      const _p$25 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "HTMLTextAreaElement"), "prototype"), "isPrototypeOf", [v_goal]));
      return _p$25;
    }), () => {
      const _p$25 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "HTMLTextAreaElement"), "prototype"), "isPrototypeOf", [v_approach_a]));
      return _p$25;
    }), () => {
      const _p$25 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "HTMLTextAreaElement"), "prototype"), "isPrototypeOf", [v_approach_b]));
      return _p$25;
    }), () => {
      const _p$25 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "HTMLButtonElement"), "prototype"), "isPrototypeOf", [v_submit]));
      return _p$25;
    }))) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document");
    const _p$25 = "div";
    const v_options = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "createElement", [_p$25]);
    const _p$26 = "mooncode-comparison-options";
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_options, "className", _p$26);
    const _p$27 = (v_label, v_entries) => {
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document");
      const _p$28 = "label";
      const v_wrap = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "createElement", [_p$28]);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_wrap, "textContent", v_label);
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document");
      const _p$29 = "select";
      const v_select = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "createElement", [_p$29]);
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_entries);
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$7 = 0;
      while (true) {
        const _ = _tmp$7;
        if (_ < _bind$4) {
          const item_12895 = _bind$5[_];
          const v_value = _M0FP36vectie14moondesk_2dweb6bridge3get(item_12895, "0");
          const v_title = _M0FP36vectie14moondesk_2dweb6bridge3get(item_12895, "1");
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_select, "add", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Option"), [v_title, v_value])]);
          _tmp$7 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_wrap, "append", [v_select]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_options, "append", [v_wrap]);
      return v_select;
    };
    const v_labeled_select = _p$27;
    const _p$28 = "Compare";
    const _p$29 = "approaches";
    const _p$30 = "Implementation approaches";
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$29, _p$30]);
    const _p$31 = "models";
    const _p$32 = "Model answers · read only";
    const v_mode = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_labeled_select, [_p$28, _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$5, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$31, _p$32])])]);
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_mode, "parentElement"), "classList");
    const _p$33 = "mooncode-comparison-mode";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "add", [_p$33]);
    const _p$34 = "[data-testid=\"mooncode-center\"]";
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "closest", [_p$34]);
    const _p$35 = "[data-models]";
    const v_model_source = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge10method__if(_tmp$7, "querySelector", [_p$35]), () => {
      const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document");
      const _p$36 = "[data-models]";
      return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "querySelector", [_p$36]);
    });
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "String"), [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "dataset"), "models"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_model_source, "dataset"), "models")), () => {
      const _p$36 = "";
      return _p$36;
    })]);
    const _p$36 = "\n";
    const v_available = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "split", [_p$36]), "filter", [_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Boolean")]);
    const _p$37 = "";
    const _p$38 = "Default model";
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge4list([_p$37, _p$38])]);
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Array");
    const _p$39 = (v_value) => _M0FP36vectie14moondesk_2dweb6bridge4list([v_value, v_value]);
    const v_model_entries = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_tmp$9, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "from", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_available, "map", [_p$39])])]));
    const _p$40 = "Model A";
    const v_model_a = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_labeled_select, [_p$40, v_model_entries]);
    const _p$41 = "Model B";
    const v_model_b = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_labeled_select, [_p$41, v_model_entries]);
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_model_a, "value", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_model_source, "dataset"), "selectedModel"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_available, _M0FP36vectie14moondesk_2dweb6bridge4text(0))), () => {
      const _p$42 = "";
      return _p$42;
    }));
    const _p$42 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_available, "length"), 1, ">");
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$42)) {
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_model_b, "value", _M0FP36vectie14moondesk_2dweb6bridge3get(v_available, _M0FP36vectie14moondesk_2dweb6bridge4text(1)));
    }
    const _p$43 = () => {
      const _p$44 = `moondesk.compare.draft:${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "dataset"), "workspaceId"), () => {
        const _p$45 = "general";
        return _p$45;
      }))}`;
      return _p$44;
    };
    const v_draft_key = _p$43;
    const v_live_drafts = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Map"), []);
    const v_busy = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
    const _p$44 = () => {
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_submit, "disabled", _M0FP36vectie14moondesk_2dweb6bridge11alternative(v_busy.val, () => {
        const _p$45 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_goal, "value"), "trim", []));
        return _p$45;
      }));
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const v_sync_submit = _p$44;
    const _p$45 = () => {
      const v_draft = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "goal", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_goal, "value") }, { _0: "a", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_approach_a, "value") }, { _0: "b", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_approach_b, "value") }, { _0: "mode", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_mode, "value") }, { _0: "modelA", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_model_a, "value") }, { _0: "modelB", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_model_b, "value") }], 6));
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_live_drafts, "set", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_draft_key, []), v_draft]);
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "localStorage"), "setItem", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_draft_key, []), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "JSON"), "stringify", [v_draft])]);
        return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
      });
      if (_bind$3.$tag === 1) {
        const _Ok = _bind$3;
        const _x = _Ok._0;
        if (_x.$tag === 1) {
          const _Some = _x;
          const _result = _Some._0;
          return _result;
        }
      }
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_sync_submit, []);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const v_save_draft = _p$45;
    const _p$46 = () => {
      const v_draft = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(v_live_drafts, "get", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_draft_key, [])]), () => _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0))));
      const _p$47 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_live_drafts, "has", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_draft_key, [])]));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$47)) {
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
          v_draft.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "localStorage"), "getItem", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_draft_key, [])]), () => {
            const _p$48 = "{}";
            return _p$48;
          })]);
          v_draft.val;
          return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
        });
        if (_bind$3.$tag === 1) {
          const _Ok = _bind$3;
          const _x = _Ok._0;
          if (_x.$tag === 1) {
            const _Some = _x;
            const _result = _Some._0;
            return _result;
          }
        }
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_goal, "value", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_draft.val, "goal"), () => {
        const _p$48 = "";
        return _p$48;
      }));
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_approach_a, "value", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_draft.val, "a"), () => {
        const _p$48 = "";
        return _p$48;
      }));
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_approach_b, "value", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_draft.val, "b"), () => {
        const _p$48 = "";
        return _p$48;
      }));
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_mode, "value", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_draft.val, "mode"), () => {
        const _p$48 = "approaches";
        return _p$48;
      }));
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge4list([v_model_a, _M0FP36vectie14moondesk_2dweb6bridge3get(v_draft.val, "modelA")]), _M0FP36vectie14moondesk_2dweb6bridge4list([v_model_b, _M0FP36vectie14moondesk_2dweb6bridge3get(v_draft.val, "modelB")])]));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$11 = 0;
      while (true) {
        const _ = _tmp$11;
        if (_ < _bind$4) {
          const item_14735 = _bind$5[_];
          _L: {
            const v_select = _M0FP36vectie14moondesk_2dweb6bridge3get(item_14735, "0");
            const v_selected = _M0FP36vectie14moondesk_2dweb6bridge3get(item_14735, "1");
            const _p$48 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_selected, _M0FP36vectie14moondesk_2dweb6bridge7missing);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$48)) {
              break _L;
            }
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_selected, () => {
              const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Array"), "from", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_select, "options")]);
              const _p$49 = (v_option) => {
                const _p$50 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_option, "value"), v_selected);
                return _p$50;
              };
              const _p$50 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$12, "some", [_p$49]));
              return _p$50;
            }))) {
              const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Option");
              const _p$49 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_selected)} (saved selection)`;
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_select, "add", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$12, [_p$49, v_selected])]);
            }
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_select, "value", v_selected);
            break _L;
          }
          _tmp$11 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_mode, "value");
      const _p$48 = "models";
      const _p$49 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$12, _p$48);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_approach_a, "disabled", _p$49);
      const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_mode, "value");
      const _p$50 = "models";
      const _p$51 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$13, _p$50);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_approach_b, "disabled", _p$51);
      let _tmp$14;
      const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_mode, "value");
      const _p$52 = "models";
      const _p$53 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$15, _p$52);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$53)) {
        const _p$54 = "Compare model answers";
        _tmp$14 = _p$54;
      } else {
        const _p$54 = "Run isolated comparison";
        _tmp$14 = _p$54;
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_submit, "textContent", _tmp$14);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_sync_submit, []);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const v_restore_draft = _p$46;
    const _p$47 = "input";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_form, "addEventListener", [_p$47, v_save_draft]);
    const _p$48 = "change";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_form, "addEventListener", [_p$48, v_save_draft]);
    const _p$49 = "change";
    const _p$50 = () => {
      const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_mode, "value");
      const _p$51 = "models";
      const _p$52 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$11, _p$51);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_approach_a, "disabled", _p$52);
      const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_mode, "value");
      const _p$53 = "models";
      const _p$54 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$12, _p$53);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_approach_b, "disabled", _p$54);
      let _tmp$13;
      const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_mode, "value");
      const _p$55 = "models";
      const _p$56 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$14, _p$55);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$56)) {
        const _p$57 = "Compare model answers";
        _tmp$13 = _p$57;
      } else {
        const _p$57 = "Run isolated comparison";
        _tmp$13 = _p$57;
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_submit, "textContent", _tmp$13);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_mode, "addEventListener", [_p$49, _p$50]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_form, "prepend", [v_options]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_restore_draft, []);
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_submit, "dataset");
    const _p$51 = "true";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$11, "compareReady", _p$51);
    const v_scope = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "dataset"), "workspaceId"), () => {
      const _p$52 = "";
      return _p$52;
    }));
    const v_restore_epoch = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _p$52 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
      v_restore_epoch.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_restore_epoch.val, 1);
      const v_epoch = v_restore_epoch.val;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "load:./mooncode-compare-evidence-runtime.js"), []), (_cont_param) => {
        let _err;
        _L: {
          const _bind$4 = _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS919(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS7488State__3(_cont_param, bindings, v_watch_comparison, v_render_comparison_sessions, v_root, v_panel, v_status, v_restore_epoch, v_epoch, _cont, _err_cont));
          let _tmp$12;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$12 = _ok._0;
          } else {
            const _err$2 = _bind$4;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$13 = _tmp$12;
          if (_tmp$13.$tag === 1) {
            const _Some = _tmp$13;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$12;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$12 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$13 = _tmp$12;
      if (_tmp$13.$tag === 1) {
        const _Some = _tmp$13;
        const _payload = _Some._0;
        return _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS919(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS7488State__3(_payload, bindings, v_watch_comparison, v_render_comparison_sessions, v_root, v_panel, v_status, v_restore_epoch, v_epoch, _cont, _err_cont));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    const v_restore_comparison = _p$52;
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_restore_comparison, []);
    const _p$53 = "\n";
    const v_model_signature = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge4call(v_available, "join", [_p$53]));
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "MutationObserver");
    const _p$54 = () => {
      const v_models = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const _p$55 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "isConnected"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$55)) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_observer.val, "disconnect", []);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const _p$56 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "dataset"), "workspaceId"), () => {
        const _p$57 = "";
        return _p$57;
      }), v_scope.val);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$56)) {
        v_scope.val = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "dataset"), "workspaceId"), () => {
          const _p$57 = "";
          return _p$57;
        });
        v_scope.val;
        const v_previous = _M0FP36vectie14moondesk_2dweb6bridge4call(v_comparisons.val, "get", [v_panel]);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_previous, "timer"))) {
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "clearTimeout"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_previous, "timer")]);
        }
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_comparisons.val, "delete", [v_panel]);
        const _p$57 = "[data-developer-compare-results-host]";
        _M0FP36vectie14moondesk_2dweb6bridge10method__if(_M0FP36vectie14moondesk_2dweb6bridge4call(v_panel, "querySelector", [_p$57]), "replaceChildren", []);
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_restore_draft, []);
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_restore_comparison, []);
      }
      const _p$57 = "[data-testid=\"mooncode-center\"]";
      const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "closest", [_p$57]);
      const _p$58 = "[data-models]";
      const v_source = _M0FP36vectie14moondesk_2dweb6bridge10method__if(_tmp$13, "querySelector", [_p$58]);
      const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "String"), [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "dataset"), "models"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_source, "dataset"), "models")), () => {
        const _p$59 = "";
        return _p$59;
      })]);
      const _p$59 = "\n";
      v_models.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$14, "split", [_p$59]), "filter", [_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Boolean")]);
      const _tmp$15 = v_models.val;
      const _p$60 = "\n";
      const _p$61 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$15, "join", [_p$60]), v_model_signature.val);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$61)) {
        const _tmp$16 = v_models.val;
        const _p$62 = "\n";
        v_model_signature.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$16, "join", [_p$62]);
        v_model_signature.val;
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([v_model_a, v_model_b]));
        const _bind$4 = _bind$3.len;
        const _bind$5 = _bind$3.buf;
        let _tmp$17 = 0;
        while (true) {
          const _ = _tmp$17;
          if (_ < _bind$4) {
            const item_17444 = _bind$5[_];
            const v_selected = _M0FP36vectie14moondesk_2dweb6bridge3get(item_17444, "value");
            const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Option");
            const _p$63 = "Default model";
            const _p$64 = "";
            const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$18, [_p$63, _p$64])]);
            const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Array");
            const _tmp$21 = v_models.val;
            const _p$65 = (v_model) => _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Option"), [v_model, v_model]);
            _M0FP36vectie14moondesk_2dweb6bridge4call(item_17444, "replaceChildren", _M0FP36vectie14moondesk_2dweb6bridge6spread([_tmp$19, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$20, "from", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$21, "map", [_p$65])])]));
            let _tmp$22;
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_models.val, "includes", [v_selected]))) {
              _tmp$22 = v_selected;
            } else {
              const _p$66 = "";
              _tmp$22 = _p$66;
            }
            _M0FP36vectie14moondesk_2dweb6bridge3put(item_17444, "value", _tmp$22);
            _tmp$17 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_restore_draft, []);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    v_observer.val = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$12, [_p$54]);
    const _tmp$13 = v_observer.val;
    const _p$55 = "[data-testid=\"mooncode-center\"]";
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "closest", [_p$55]), () => v_root);
    const _tmp$15 = { _0: "childList", _1: true };
    const _tmp$16 = { _0: "subtree", _1: true };
    const _tmp$17 = { _0: "attributes", _1: true };
    const _p$56 = "data-models";
    const _p$57 = "data-workspace-id";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$13, "observe", [_tmp$14, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$15, _tmp$16, _tmp$17, { _0: "attributeFilter", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_p$56, _p$57]) }], 4))]);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "__mooncodeCompareDraft"))) {
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_goal, "value", _M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "__mooncodeCompareDraft"));
      const _p$58 = "Improve the current result with the smallest safe change.";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_approach_a, "value", _p$58);
      const _p$59 = "Use a materially different implementation strategy.";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_approach_b, "value", _p$59);
      const _p$60 = "";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_root, "__mooncodeCompareDraft", _p$60);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_save_draft, []);
    }
    const _p$58 = "submit";
    const _p$59 = (v_event) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_event, "preventDefault", []);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge11alternativeHRPC15error5Error(v_busy.val, () => {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_goal, "value"), "trim", []);
        let _tmp$18;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$18 = _ok._0;
        } else {
          return _bind$5;
        }
        const _p$60 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$18);
        return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_p$60);
      });
      let _tmp$18;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$18 = _ok._0;
      } else {
        return _bind$4;
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$18)) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      v_busy.val = true;
      v_busy.val;
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_sync_submit, []);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      v_restore_epoch.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_restore_epoch.val, 1);
      v_restore_epoch.val;
      const _defer = () => {
        v_busy.val = false;
        v_busy.val;
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_sync_submit, []);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(undefined);
      };
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
          const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "load:./mooncode-compare-evidence-runtime.js"), []), (_cont_param) => {
            let _err$2;
            _L$2: {
              const _bind$8 = _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS922(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS8138State__5(_cont_param, bindings, v_create_comparison_session, v_start_comparison_branches, v_watch_comparison, v_render_comparison_sessions, v_root, v_panel, v_goal, v_approach_a, v_approach_b, v_status, v_mode, v_model_a, v_model_b, v_save_draft, _cont$2, _err_cont$2));
              let _bind$9;
              if (_bind$8.$tag === 1) {
                const _ok = _bind$8;
                _bind$9 = _ok._0;
              } else {
                const _err$3 = _bind$8;
                _err$2 = _err$3._0;
                break _L$2;
              }
              if (_bind$9 === undefined) {
                return;
              } else {
                const _Some = _bind$9;
                const _payload = _Some;
                _cont$2(_payload);
                return;
              }
            }
            _err_cont$2(_err$2);
          }, _err_cont$2);
          let _tmp$19;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$19 = _ok._0;
          } else {
            return _bind$7;
          }
          const _tmp$20 = _tmp$19;
          if (_tmp$20.$tag === 1) {
            const _Some = _tmp$20;
            const _payload = _Some._0;
            return _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS922(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS8138State__5(_payload, bindings, v_create_comparison_session, v_start_comparison_branches, v_watch_comparison, v_render_comparison_sessions, v_root, v_panel, v_goal, v_approach_a, v_approach_b, v_status, v_mode, v_model_a, v_model_b, v_save_draft, _cont$2, _err_cont$2));
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$7 = _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS920(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS8088State__2(_cont_param, v_status, _defer));
            let _tmp$19;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$19 = _ok._0;
            } else {
              const _err$3 = _bind$7;
              _err$2 = _err$3._0;
              break _L$2;
            }
            const _tmp$20 = _tmp$19;
            if (_tmp$20.$tag === 1) {
              const _Some = _tmp$20;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err$2);
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$7 = _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS920(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS80819_2adefer__try_2f233(_cont_param, _defer));
            let _tmp$19;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$19 = _ok._0;
            } else {
              const _err$3 = _bind$7;
              _err$2 = _err$3._0;
              break _L$2;
            }
            const _tmp$20 = _tmp$19;
            if (_tmp$20.$tag === 1) {
              const _Some = _tmp$20;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err$2);
        });
        let _bind$7;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _bind$7 = _ok._0;
        } else {
          const _err$2 = _bind$6;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$7 === undefined) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        } else {
          const _Some = _bind$7;
          const _payload = _Some;
          return _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS920(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS8088State__2(_payload, v_status, _defer));
        }
      }
      return _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initializeN16_2aasync__driverS920(new _M0DTP36vectie14moondesk_2dweb30mooncode__compare__runtime__js72_24vectie_2fmoondesk_2dweb_2fmooncode__compare__runtime__js_2einitializeL5StateS80819_2adefer__try_2f233(_err, _defer));
    });
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_form, "addEventListener", [_p$58, _p$59]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_install_moon_code_compare.val = _p$10;
  v_comparisons.val = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "WeakMap"), []);
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "startComparisonBranches", _1: v_start_comparison_branches.val }, { _0: "comparisonNeedsRefresh", _1: v_comparison_needs_refresh.val }, { _0: "openMoonCodeCompareFrom", _1: v_open_moon_code_compare_from.val }, { _0: "installMoonCodeCompare", _1: v_install_moon_code_compare.val }], 4));
}
export { _M0FP36vectie14moondesk_2dweb30mooncode__compare__runtime__js10initialize as initialize }
