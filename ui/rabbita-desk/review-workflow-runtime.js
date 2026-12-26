// Generated from ui/desk-web/review_workflow_runtime_js/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "./review-findings.js"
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
var _M0MPC16double6Double8mod__ffi = (a, b) => (a % b);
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
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__symbol = (n) => Object.is(typeof n, "symbol");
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
function _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS5458State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS5458State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS5458State__1(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS5458State__1.prototype.$tag = 1;
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS6068State__0(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS6068State__0.prototype.$tag = 0;
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS6628State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS6628State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS6628State__1(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS6628State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS6978State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS6978State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS6978State__1(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS6978State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS7438State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS7438State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS7438State__1(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS7438State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS6938State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS6938State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS7398State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS7398State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS8158State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS8158State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS8158State__1(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS8158State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS8158State__2(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS8158State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS8108State__0(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
_M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS8108State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS8109_2afor__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
_M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS8109_2afor__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS8108State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
}
_M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS8108State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS9238State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS9238State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS92319_2adefer__try_2f455(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS92319_2adefer__try_2f455.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS9238State__2(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS9238State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS9708State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS9708State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS97019_2adefer__try_2f481(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS97019_2adefer__try_2f481.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS9708State__2(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS9708State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS10178State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS10178State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS101719_2adefer__try_2f495(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS101719_2adefer__try_2f495.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS10178State__2(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS10178State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS11178State__0(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS11178State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS11178State__1(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS11178State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS5758State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS5758State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS5718State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS5718State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS6018State__0(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23) {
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
  this._22 = param22;
  this._23 = param23;
}
_M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS6018State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS6578State__0(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
}
_M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS6578State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS9008State__0(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS9008State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS9288State__0(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS9288State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS9758State__0(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS9758State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS10228State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS10228State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS10668State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS10668State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS10628State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS10628State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS10998State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS10998State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS10958State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS10958State__0.prototype.$tag = 0;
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
var _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS432 = 1;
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
function _M0IPC16double6DoublePB3Mod3mod(self, other) {
  return _M0MPC16double6Double8mod__ffi(self, other);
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
      return _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS432;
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
function _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS438(_state) {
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
      const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS438(new _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(_cont_param));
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
    return _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS438(new _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(_payload));
  }
}
function _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS452(_state) {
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
          const _bind$8 = _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS452(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(_cont_param, coro));
          if (_bind$8 === -1) {
            return;
          } else {
            return;
          }
        }, (_cont_param) => {
          const _bind$8 = _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS452(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(_cont_param, coro));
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
          _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS452(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(_payload, coro));
        }
        break _L;
      }
      _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS452(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(_err, coro));
    }
  };
  coro.state = new _M0DTP411moonbitlang5async8internal9coroutine5State7Suspend(run);
  _M0MPC15deque5Deque10push__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later, coro);
  _M0MPC13set3Set6insertGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.all_coros, coro);
  return coro;
}
function _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS492GuE(_state) {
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
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS492GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_cont_param));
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
      return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS492GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_err));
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
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS492GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(_cont_param, _defer));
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
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS492GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(_cont_param, _defer));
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
          return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS492GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(_payload, _defer));
        }
      }
      return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS492GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(_err, _defer));
    }
  }
}
function _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS534GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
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
        const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS534GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param));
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
        const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS534GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176(_cont_param));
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
      return _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS534GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload));
    } else {
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
    }
  }
  return _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS534GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176(_err));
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
function _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS557GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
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
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS557GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param, waiter, _defer));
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
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS557GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95(_cont_param, _controller, _defer));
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
        return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS557GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload, waiter, _defer));
      }
    }
    return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS557GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95(_err, _controller, _defer));
  } else {
    let _err;
    _L: {
      const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelGuE((_cont$2, _err_cont$2) => _M0FP411moonbitlang5async8internal9coroutine7suspend(_cont$2, _err_cont$2), (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS557GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param, waiter, _defer));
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
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS557GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_cont_param, _defer));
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
        return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS557GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload, waiter, _defer));
      }
    }
    return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS557GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_err, _defer));
  }
}
function _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS623GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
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
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS623GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3(_cont_param, resolve, reject, _defer));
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
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS623GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153(_cont_param, reject, _defer));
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
          return _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS623GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3(_payload, resolve, reject, _defer));
        }
      }
      return _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS623GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153(_err, reject, _defer));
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
function _M0FP36vectie14moondesk_2dweb6bridge8or__else(item, f) {
  return _M0FP36vectie14moondesk_2dweb6bridge7present(item) ? item : f();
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
function _M0FP36vectie14moondesk_2dweb6bridge4kind(item) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(item) ? "string" : _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool(item) ? "boolean" : _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(item) ? "number" : _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(item) ? "undefined" : _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__symbol(item) ? "symbol" : _M0FP36vectie14moondesk_2dweb6bridge7present(_M0FP36vectie14moondesk_2dweb6bridge3get(item, "call")) ? "function" : "object";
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
function _M0FP36vectie14moondesk_2dweb6bridge12throw__error(error) {
  const signal = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("AbortSignal"), "abort", [error]);
  return _M0FP36vectie14moondesk_2dweb6bridge4call(signal, "throwIfAborted", []);
}
function _M0FP36vectie14moondesk_2dweb6bridge7checked(action) {
  return _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(action, undefined);
}
function _M0FP36vectie14moondesk_2dweb6bridge7invalid(error) {
  return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie14moondesk_2dweb6bridge7InvalidE3Err(new _M0DTPC15error5Error52vectie_2fmoondesk_2dweb_2fbridge_2eInvalid_2eInvalid(error));
}
function _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS823(_state) {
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
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS823(new _M0DTP36vectie14moondesk_2dweb6bridge42_24vectie_2fmoondesk_2dweb_2fbridge_2ewaitL5StateS2008State__0(_cont_param));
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
    return _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS823(new _M0DTP36vectie14moondesk_2dweb6bridge42_24vectie_2fmoondesk_2dweb_2fbridge_2ewaitL5StateS2008State__0(_payload));
  } else {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  }
}
function _M0FP36vectie14moondesk_2dweb6bridge6reject(error) {
  return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Promise"), "reject", [error]);
}
function _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS842(_state) {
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
          const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS842(new _M0DTP36vectie14moondesk_2dweb6bridge45_24vectie_2fmoondesk_2dweb_2fbridge_2epromiseL5StateS21412_2atry_2f151(_cont_param));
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
    return _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS842(new _M0DTP36vectie14moondesk_2dweb6bridge45_24vectie_2fmoondesk_2dweb_2fbridge_2epromiseL5StateS21412_2atry_2f151(_err));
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
function _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS872(_state) {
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
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS872(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS2298State__0(_cont_param));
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
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS872(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS22912_2atry_2f186(_cont_param));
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
      return _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS872(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS2298State__0(_payload));
    }
  }
  return _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS872(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS22912_2atry_2f186(_err));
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
function _M0FP36vectie14moondesk_2dweb20workspace__observers14in__transcript(target) {
  const element = _M0FP36vectie14moondesk_2dweb6bridge7present(_M0FP36vectie14moondesk_2dweb6bridge3get(target, "closest")) ? target : _M0FP36vectie14moondesk_2dweb6bridge3get(target, "parentElement");
  const _p$2 = ".mooncode-transcript-list";
  return _M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge10method__if(element, "closest", [_p$2]));
}
function _M0FP36vectie14moondesk_2dweb20workspace__observers16transcript__only(records) {
  const size = _M0FP36vectie14moondesk_2dweb6bridge3get(records, "length");
  if (!_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(size)) {
    return false;
  }
  const count = size;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < count) {
      if (!_M0FP36vectie14moondesk_2dweb20workspace__observers14in__transcript(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(records, i), "target"))) {
        return false;
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return count > 0;
}
function _M0FP36vectie14moondesk_2dweb20workspace__observers19outside__transcript(callback) {
  const _p$2 = (records) => {
    if (_M0FP36vectie14moondesk_2dweb20workspace__observers16transcript__only(records)) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    return _M0FP36vectie14moondesk_2dweb6bridge6invoke(callback, []);
  };
  return _p$2;
}
function _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS919(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_response = _State_0._1;
      const _cont_param = _State_0._0;
      const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_response, "ok"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$2)) {
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Error"), [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "error"), "message"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "error")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "message")), () => {
          const _p$3 = "Unable to load review. Try again.";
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
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_cont_param));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._2;
      const _cont = _State_1._1;
      const _cont_param = _State_1._0;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "json", []);
      let _tmp$3;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$3, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$5 = _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS919(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS5458State__0(_cont_param$2, _cont_param));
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
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS5458State__0(_payload, _cont_param);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS920(_state) {
  const _State_0 = _state;
  const v_state = _State_0._2;
  const v_message = _State_0._1;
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
    const _Err = _cont_param;
    const _failure = _Err._0;
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_message.val, [v_state, _M0FP36vectie14moondesk_2dweb6bridge3get(_failure, "message")]);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS921(_state) {
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS922(_state) {
  const _State_0 = _state;
  const v_heading = _State_0._5;
  const v_state = _State_0._4;
  const v_message = _State_0._3;
  const v_element = _State_0._2;
  const v_review_json_changes = _State_0._1;
  const _cont_param = _State_0._0;
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_review_json_changes.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "before"), _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "after")]);
  let v_changes;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    v_changes = _ok._0;
  } else {
    return _bind$3;
  }
  const _tmp$2 = v_element.val;
  const _p$2 = "div";
  const _p$3 = "";
  const _p$4 = "review-workflow-structure";
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$2, [_p$2, _p$3, _p$4]);
  let v_tree;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    v_tree = _ok._0;
  } else {
    return _bind$4;
  }
  const _tmp$3 = v_element.val;
  const _p$5 = "strong";
  const _p$6 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_changes, "length"))} JSON value changes`;
  const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [_p$5, _p$6]);
  let _tmp$4;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _tmp$4 = _ok._0;
  } else {
    return _bind$5;
  }
  const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_tree, "append", [_tmp$4]);
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _ok._0;
  } else {
    return _bind$6;
  }
  const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_changes);
  const _bind$8 = _bind$7.len;
  const _bind$9 = _bind$7.buf;
  let _tmp$5 = 0;
  while (true) {
    const _ = _tmp$5;
    if (_ < _bind$8) {
      const item_8968 = _bind$9[_];
      const _tmp$6 = v_element.val;
      const _p$7 = "pre";
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_8968, "kind"));
      const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_8968, "path"));
      const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge3get(item_8968, "before")]);
      let _tmp$9;
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _tmp$9 = _ok._0;
      } else {
        return _bind$10;
      }
      const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge8or__else(_tmp$9, () => {
        const _p$8 = "(absent)";
        return _p$8;
      }));
      const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge3get(item_8968, "after")]);
      let _tmp$11;
      if (_bind$11.$tag === 1) {
        const _ok = _bind$11;
        _tmp$11 = _ok._0;
      } else {
        return _bind$11;
      }
      const _p$8 = `${_tmp$7} ${_tmp$8}\n− ${_tmp$10}\n+ ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge8or__else(_tmp$11, () => {
        const _p$9 = "(absent)";
        return _p$9;
      }))}`;
      const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$6, [_p$7, _p$8]);
      let _tmp$12;
      if (_bind$12.$tag === 1) {
        const _ok = _bind$12;
        _tmp$12 = _ok._0;
      } else {
        return _bind$12;
      }
      const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_tree, "append", [_tmp$12]);
      if (_bind$13.$tag === 1) {
        const _ok = _bind$13;
        _ok._0;
      } else {
        return _bind$13;
      }
      _tmp$5 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_heading, "after", [v_tree]);
  if (_bind$10.$tag === 1) {
    const _ok = _bind$10;
    _ok._0;
  } else {
    return _bind$10;
  }
  const _tmp$6 = v_message.val;
  const _p$7 = "JSON comparison loaded. Key order and formatting differences are ignored.";
  const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$6, [v_state, _p$7]);
  if (_bind$11.$tag === 1) {
    const _ok = _bind$11;
    _ok._0;
  } else {
    return _bind$11;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS923(_state) {
  const _State_0 = _state;
  const v_navigate = _State_0._23;
  const v_selected = _State_0._22;
  const v_anchors = _State_0._21;
  const v_view = _State_0._20;
  const v_count = _State_0._19;
  const v_tokens = _State_0._18;
  const v_mode = _State_0._17;
  const v_generation = _State_0._16;
  const v_commit = _State_0._15;
  const v_state = _State_0._14;
  const v_run = _State_0._13;
  const v_message = _State_0._12;
  const v_request = _State_0._11;
  const v_add_finding = _State_0._10;
  const v_storage_write = _State_0._9;
  const v_storage_read = _State_0._8;
  const v_button = _State_0._7;
  const v_element = _State_0._6;
  const v_review_changed_tokens = _State_0._5;
  const v_review_json_changes = _State_0._4;
  const v_review_diff_pairs = _State_0._3;
  const v_review_finding_prompt = _State_0._2;
  const v_review_diff_sections = _State_0._1;
  const _cont_param = _State_0._0;
  const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_generation.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "generation"));
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$2)) {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
  }
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_review_diff_sections.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "body")]);
  let v_files;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    v_files = _ok._0;
  } else {
    return _bind$3;
  }
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "detail");
  const _tmp$3 = v_element.val;
  const _p$3 = "h4";
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [_p$3, _M0FP36vectie14moondesk_2dweb6bridge3get(v_commit, "subject")]);
  let _tmp$4;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _tmp$4 = _ok._0;
  } else {
    return _bind$4;
  }
  const _tmp$5 = _tmp$4;
  const _tmp$6 = v_element.val;
  const _p$4 = "p";
  const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_commit, "author"));
  const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_commit, "date"));
  const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_commit, "oid"), "slice", [0, 8]);
  let _tmp$9;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _tmp$9 = _ok._0;
  } else {
    return _bind$5;
  }
  const _p$5 = `${_tmp$7} · ${_tmp$8} · ${_M0FP36vectie14moondesk_2dweb6bridge4text(_tmp$9)}`;
  const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$6, [_p$4, _p$5]);
  let _tmp$10;
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _tmp$10 = _ok._0;
  } else {
    return _bind$6;
  }
  const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$2, "replaceChildren", [_tmp$5, _tmp$10]);
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _ok._0;
  } else {
    return _bind$7;
  }
  const _tmp$11 = v_element.val;
  const _p$6 = "div";
  const _p$7 = "";
  const _p$8 = "review-workflow-toolbar";
  const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$11, [_p$6, _p$7, _p$8]);
  let v_toolbar;
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    v_toolbar = _ok._0;
  } else {
    return _bind$8;
  }
  const _tmp$12 = v_button.val;
  const _p$9 = "Side by side";
  const _p$10 = () => {
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_view.val, "classList");
    const _p$11 = "split";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$13, "toggle", [_p$11]);
    const _tmp$14 = v_mode.val;
    let _tmp$15;
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_view.val, "classList");
    const _p$12 = "split";
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$16, "contains", [_p$12]))) {
      const _p$13 = "Unified";
      _tmp$15 = _p$13;
    } else {
      const _p$13 = "Side by side";
      _tmp$15 = _p$13;
    }
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$14, "textContent", _tmp$15);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$12, [_p$9, _p$10]);
  let _tmp$13;
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    _tmp$13 = _ok._0;
  } else {
    return _bind$9;
  }
  v_mode.val = _tmp$13;
  const _tmp$14 = v_button.val;
  const _p$11 = "Highlight changed tokens";
  const _p$12 = () => {
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_view.val, "classList");
    const _p$13 = "tokens";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$15, "toggle", [_p$13]);
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_view.val, "classList");
    const _p$14 = "tokens";
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$16, "contains", [_p$14]))) {
      const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_view.val, "classList");
      const _p$15 = "split";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$17, "add", [_p$15]);
      const _tmp$18 = v_mode.val;
      const _p$16 = "Unified";
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$18, "textContent", _p$16);
    }
    const _tmp$17 = v_tokens.val;
    const _p$15 = "aria-pressed";
    const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge6global("String");
    const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_view.val, "classList");
    const _p$16 = "tokens";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$17, "setAttribute", [_p$15, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$18, [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$19, "contains", [_p$16])])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$14, [_p$11, _p$12]);
  let _tmp$15;
  if (_bind$10.$tag === 1) {
    const _ok = _bind$10;
    _tmp$15 = _ok._0;
  } else {
    return _bind$10;
  }
  v_tokens.val = _tmp$15;
  const _tmp$16 = v_tokens.val;
  const _p$13 = "aria-pressed";
  const _p$14 = "false";
  const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$16, "setAttribute", [_p$13, _p$14]);
  if (_bind$11.$tag === 1) {
    const _ok = _bind$11;
    _ok._0;
  } else {
    return _bind$11;
  }
  const _tmp$17 = v_element.val;
  const _p$15 = "span";
  const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$17, [_p$15]);
  let _tmp$18;
  if (_bind$12.$tag === 1) {
    const _ok = _bind$12;
    _tmp$18 = _ok._0;
  } else {
    return _bind$12;
  }
  v_count.val = _tmp$18;
  const _tmp$19 = v_element.val;
  const _p$16 = "div";
  const _p$17 = "";
  const _p$18 = "review-workflow-diff";
  const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$19, [_p$16, _p$17, _p$18]);
  let _tmp$20;
  if (_bind$13.$tag === 1) {
    const _ok = _bind$13;
    _tmp$20 = _ok._0;
  } else {
    return _bind$13;
  }
  v_view.val = _tmp$20;
  v_anchors.val = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
  v_selected.val = 0;
  const _tmp$21 = v_button.val;
  const _p$19 = "Previous change";
  const _p$20 = () => {
    const _tmp$22 = v_navigate.val;
    const _p$21 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
    return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$22, [_p$21]);
  };
  const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$21, [_p$19, _p$20]);
  let _tmp$22;
  if (_bind$14.$tag === 1) {
    const _ok = _bind$14;
    _tmp$22 = _ok._0;
  } else {
    return _bind$14;
  }
  const _tmp$23 = _tmp$22;
  const _tmp$24 = v_button.val;
  const _p$21 = "Next change";
  const _p$22 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_navigate.val, [1]);
  const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$24, [_p$21, _p$22]);
  let _tmp$25;
  if (_bind$15.$tag === 1) {
    const _ok = _bind$15;
    _tmp$25 = _ok._0;
  } else {
    return _bind$15;
  }
  const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_toolbar, "append", [_tmp$23, _tmp$25, v_mode.val, v_tokens.val, v_count.val]);
  if (_bind$16.$tag === 1) {
    const _ok = _bind$16;
    _ok._0;
  } else {
    return _bind$16;
  }
  const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "detail"), "append", [v_toolbar, v_view.val]);
  if (_bind$17.$tag === 1) {
    const _ok = _bind$17;
    _ok._0;
  } else {
    return _bind$17;
  }
  const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_files);
  const _bind$19 = _bind$18.len;
  const _bind$20 = _bind$18.buf;
  let _tmp$26 = 0;
  while (true) {
    const _ = _tmp$26;
    if (_ < _bind$19) {
      const item_8351 = _bind$20[_];
      const _tmp$27 = v_element.val;
      const _p$23 = "h5";
      const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$27, [_p$23, _M0FP36vectie14moondesk_2dweb6bridge3get(item_8351, "title")]);
      let v_heading;
      if (_bind$21.$tag === 1) {
        const _ok = _bind$21;
        v_heading = _ok._0;
      } else {
        return _bind$21;
      }
      const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_view.val, "append", [v_heading]);
      if (_bind$22.$tag === 1) {
        const _ok = _bind$22;
        _ok._0;
      } else {
        return _bind$22;
      }
      const _p$24 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_commit, "base"));
      const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge9and__thenHRPC15error5Error(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$24, () => {
        const _p$25 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_commit, "finding"));
        return _p$25;
      }), () => {
        const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge3get(item_8351, "title");
        const _p$25 = ".json";
        return _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$28, "endsWith", [_p$25]);
      });
      let _tmp$28;
      if (_bind$23.$tag === 1) {
        const _ok = _bind$23;
        _tmp$28 = _ok._0;
      } else {
        return _bind$23;
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$28)) {
        const _tmp$29 = v_view.val;
        const _tmp$30 = v_button.val;
        const _p$25 = "Compare JSON structure";
        const _p$26 = () => {
          const _tmp$31 = v_run.val;
          const _p$27 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
            const _tmp$32 = v_request.val;
            const _p$28 = "structure";
            const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$32, [v_state, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "action", _1: _p$28 }, { _0: "oid", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_commit, "oid") }, { _0: "path", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(item_8351, "title") }, { _0: "previous_path", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(item_8351, "previousPath") }], 4))]);
            let _tmp$33;
            if (_bind$24.$tag === 1) {
              const _ok = _bind$24;
              _tmp$33 = _ok._0;
            } else {
              return _bind$24;
            }
            const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$33, (_cont_param$2) => {
              let _err;
              _L: {
                const _bind$26 = _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS922(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS6068State__0(_cont_param$2, v_review_json_changes, v_element, v_message, v_state, v_heading));
                let _tmp$34;
                if (_bind$26.$tag === 1) {
                  const _ok = _bind$26;
                  _tmp$34 = _ok._0;
                } else {
                  const _err$2 = _bind$26;
                  _err = _err$2._0;
                  break _L;
                }
                const _tmp$35 = _tmp$34;
                if (_tmp$35.$tag === 1) {
                  const _Some = _tmp$35;
                  const _payload = _Some._0;
                  _cont(_payload);
                  return;
                } else {
                  return;
                }
              }
              _err_cont(_err);
            }, _err_cont);
            let _tmp$34;
            if (_bind$25.$tag === 1) {
              const _ok = _bind$25;
              _tmp$34 = _ok._0;
            } else {
              return _bind$25;
            }
            const _tmp$35 = _tmp$34;
            if (_tmp$35.$tag === 1) {
              const _Some = _tmp$35;
              const _payload = _Some._0;
              return _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS922(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS6068State__0(_payload, v_review_json_changes, v_element, v_message, v_state, v_heading));
            } else {
              return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
            }
          });
          return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$31, [v_state, _p$27]);
        };
        const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$30, [_p$25, _p$26]);
        let _tmp$31;
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _tmp$31 = _ok._0;
        } else {
          return _bind$24;
        }
        const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$29, "append", [_tmp$31]);
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _ok._0;
        } else {
          return _bind$25;
        }
      }
      const _p$25 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_8351, "hunks"), "length"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$25)) {
        const _tmp$29 = v_view.val;
        const _tmp$30 = v_element.val;
        const _p$26 = "pre";
        const _tmp$31 = _M0FP36vectie14moondesk_2dweb6bridge3get(item_8351, "metadata");
        const _p$27 = "\n";
        const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$31, "join", [_p$27]);
        let _tmp$32;
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _tmp$32 = _ok._0;
        } else {
          return _bind$24;
        }
        const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$30, [_p$26, _M0FP36vectie14moondesk_2dweb6bridge11alternative(_tmp$32, () => {
          const _p$28 = "No text changes";
          return _p$28;
        })]);
        let _tmp$33;
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _tmp$33 = _ok._0;
        } else {
          return _bind$25;
        }
        const _bind$26 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$29, "append", [_tmp$33]);
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _ok._0;
        } else {
          return _bind$26;
        }
      }
      const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge3get(item_8351, "hunks");
      const _p$26 = (v_hunk, v_index) => {
        const _tmp$30 = v_element.val;
        const _p$27 = "section";
        const _p$28 = "";
        const _p$29 = "review-workflow-hunk";
        const v_section = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$30, [_p$27, _p$28, _p$29]);
        const _p$30 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_section, "tabIndex", _p$30);
        const _tmp$31 = v_element.val;
        const _p$31 = "div";
        const _p$32 = "";
        const _p$33 = "review-workflow-toolbar";
        const v_header = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$31, [_p$31, _p$32, _p$33]);
        const _p$34 = `moondesk.review.viewed:${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "workspace"))}:${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_commit, "oid"))}:${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_8351, "title"))}:${_M0FP36vectie14moondesk_2dweb6bridge4text(v_index)}`;
        const v_key = _p$34;
        const _tmp$32 = v_element.val;
        const _p$35 = "label";
        const v_viewed = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$32, [_p$35]);
        const _tmp$33 = v_element.val;
        const _p$36 = "input";
        const v_checkbox = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$33, [_p$36]);
        const _p$37 = "checkbox";
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_checkbox, "type", _p$37);
        const _tmp$34 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_storage_read.val, [v_key]);
        const _p$38 = "yes";
        const _p$39 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$34, _p$38);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_checkbox, "checked", _p$39);
        const _p$40 = "change";
        const _p$41 = () => {
          const _tmp$35 = v_storage_write.val;
          let _tmp$36;
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_checkbox, "checked"))) {
            const _p$42 = "yes";
            _tmp$36 = _p$42;
          } else {
            const _p$42 = "";
            _tmp$36 = _p$42;
          }
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$35, [v_key, _tmp$36]);
          const _tmp$37 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_section, "classList");
          const _p$42 = "viewed";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$37, "toggle", [_p$42, _M0FP36vectie14moondesk_2dweb6bridge3get(v_checkbox, "checked")]);
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        };
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_checkbox, "addEventListener", [_p$40, _p$41]);
        const _tmp$35 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_section, "classList");
        const _p$42 = "viewed";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$35, "toggle", [_p$42, _M0FP36vectie14moondesk_2dweb6bridge3get(v_checkbox, "checked")]);
        const _tmp$36 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
        const _p$43 = "Viewed";
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_viewed, "append", [v_checkbox, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$36, "createTextNode", [_p$43])]);
        const _tmp$37 = v_element.val;
        const _p$44 = "code";
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_header, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$37, [_p$44, _M0FP36vectie14moondesk_2dweb6bridge3get(v_hunk, "title")]), v_viewed]);
        const _tmp$38 = v_element.val;
        const _p$45 = "textarea";
        const v_note = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$38, [_p$45]);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_note, "rows", 2);
        const _p$46 = "Describe a change to request";
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_note, "placeholder", _p$46);
        const _p$47 = "aria-label";
        const _p$48 = `Finding for ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_8351, "title"))}, ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_hunk, "title"))}`;
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_note, "setAttribute", [_p$47, _p$48]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_section, "append", [v_header]);
        const _tmp$39 = v_element.val;
        const _p$49 = "div";
        const _p$50 = "";
        const _p$51 = "review-workflow-unified";
        const v_unified = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$39, [_p$49, _p$50, _p$51]);
        const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge3get(v_hunk, "rows"));
        const _bind$25 = _bind$24.len;
        const _bind$26 = _bind$24.buf;
        let _tmp$40 = 0;
        while (true) {
          const _$2 = _tmp$40;
          if (_$2 < _bind$25) {
            const item_10498 = _bind$26[_$2];
            const _tmp$41 = v_element.val;
            const _p$52 = "div";
            const _p$53 = "";
            const _p$54 = `review-workflow-line ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_10498, "kind"))}`;
            const v_line = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$41, [_p$52, _p$53, _p$54]);
            const _tmp$42 = v_element.val;
            const _p$55 = "span";
            const _tmp$43 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [_M0FP36vectie14moondesk_2dweb6bridge3get(item_10498, "old")]);
            const _p$56 = "old-line";
            const _tmp$44 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$42, [_p$55, _tmp$43, _p$56]);
            const _tmp$45 = v_element.val;
            const _p$57 = "span";
            const _tmp$46 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [_M0FP36vectie14moondesk_2dweb6bridge3get(item_10498, "next")]);
            const _p$58 = "new-line";
            const _tmp$47 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$45, [_p$57, _tmp$46, _p$58]);
            const _tmp$48 = v_element.val;
            const _p$59 = "code";
            let _tmp$49;
            const _tmp$50 = _M0FP36vectie14moondesk_2dweb6bridge3get(item_10498, "kind");
            const _p$60 = "added";
            const _p$61 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$50, _p$60);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$61)) {
              const _p$62 = "+";
              _tmp$49 = _p$62;
            } else {
              const _tmp$51 = _M0FP36vectie14moondesk_2dweb6bridge3get(item_10498, "kind");
              const _p$62 = "removed";
              const _p$63 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$51, _p$62);
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$63)) {
                const _p$64 = "-";
                _tmp$49 = _p$64;
              } else {
                const _p$64 = " ";
                _tmp$49 = _p$64;
              }
            }
            const _p$62 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_tmp$49)}${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_10498, "text"))}`;
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_line, "append", [_tmp$44, _tmp$47, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$48, [_p$59, _p$62])]);
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_unified, "append", [v_line]);
            _tmp$40 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _tmp$41 = v_element.val;
        const _p$52 = "div";
        const _p$53 = "";
        const _p$54 = "review-workflow-split";
        const v_split = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$41, [_p$52, _p$53, _p$54]);
        const _bind$27 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_review_diff_pairs.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_hunk, "rows")]));
        const _bind$28 = _bind$27.len;
        const _bind$29 = _bind$27.buf;
        let _tmp$42 = 0;
        while (true) {
          const _$2 = _tmp$42;
          if (_$2 < _bind$28) {
            const item_10935 = _bind$29[_$2];
            const v_left = _M0FP36vectie14moondesk_2dweb6bridge3get(item_10935, "0");
            const v_right = _M0FP36vectie14moondesk_2dweb6bridge3get(item_10935, "1");
            const _tmp$43 = v_element.val;
            const _p$55 = "div";
            const _p$56 = "";
            const _p$57 = "review-workflow-pair";
            const v_pair = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$43, [_p$55, _p$56, _p$57]);
            const v_changed = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_review_changed_tokens.val, [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_left, "text"), () => {
              const _p$58 = "";
              return _p$58;
            }), _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_right, "text"), () => {
              const _p$58 = "";
              return _p$58;
            })]);
            const _p$58 = "old";
            const _tmp$44 = _M0FP36vectie14moondesk_2dweb6bridge4list([v_left, _p$58, _M0FP36vectie14moondesk_2dweb6bridge3get(v_changed, _M0FP36vectie14moondesk_2dweb6bridge4text(0))]);
            const _p$59 = "next";
            const _bind$30 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$44, _M0FP36vectie14moondesk_2dweb6bridge4list([v_right, _p$59, _M0FP36vectie14moondesk_2dweb6bridge3get(v_changed, _M0FP36vectie14moondesk_2dweb6bridge4text(1))])]));
            const _bind$31 = _bind$30.len;
            const _bind$32 = _bind$30.buf;
            let _tmp$45 = 0;
            while (true) {
              const _$3 = _tmp$45;
              if (_$3 < _bind$31) {
                const item_11152 = _bind$32[_$3];
                const v_row = _M0FP36vectie14moondesk_2dweb6bridge3get(item_11152, "0");
                const v_side = _M0FP36vectie14moondesk_2dweb6bridge3get(item_11152, "1");
                const v_parts = _M0FP36vectie14moondesk_2dweb6bridge3get(item_11152, "2");
                const _tmp$46 = v_element.val;
                const _p$60 = "div";
                const _p$61 = "";
                const _p$62 = `review-workflow-half ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "kind"), () => {
                  const _p$63 = "";
                  return _p$63;
                }))}`;
                const v_cell = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$46, [_p$60, _p$61, _p$62]);
                const _tmp$47 = v_element.val;
                const _p$63 = "code";
                const v_code = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$47, [_p$63]);
                const _tmp$48 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "createTextNode", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, _M0FP36vectie14moondesk_2dweb6bridge4text(0))]);
                const _tmp$49 = v_element.val;
                const _p$64 = "mark";
                _M0FP36vectie14moondesk_2dweb6bridge4call(v_code, "append", [_tmp$48, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$49, [_p$64, _M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, _M0FP36vectie14moondesk_2dweb6bridge4text(1))]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "createTextNode", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, _M0FP36vectie14moondesk_2dweb6bridge4text(2))])]);
                const _tmp$50 = v_element.val;
                const _p$65 = "span";
                _M0FP36vectie14moondesk_2dweb6bridge4call(v_cell, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$50, [_p$65, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [_M0FP36vectie14moondesk_2dweb6bridge8or__else(_M0FP36vectie14moondesk_2dweb6bridge3get(v_row, _M0FP36vectie14moondesk_2dweb6bridge4text(v_side)), () => {
                  const _p$66 = "";
                  return _p$66;
                })])]), v_code]);
                _M0FP36vectie14moondesk_2dweb6bridge4call(v_pair, "append", [v_cell]);
                _tmp$45 = _$3 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_split, "append", [v_pair]);
            _tmp$42 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_section, "append", [v_unified, v_split]);
        const _tmp$43 = v_button.val;
        const _p$55 = "Ask for this change";
        const _p$56 = () => {
          const _p$57 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_note, "value"), "trim", []));
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$57)) {
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_note, "focus", []);
            return _M0FP36vectie14moondesk_2dweb6bridge7missing;
          }
          const _tmp$44 = v_add_finding.val;
          const _tmp$45 = v_review_finding_prompt.val;
          const _tmp$46 = { _0: "path", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(item_8351, "title") };
          const _tmp$47 = { _0: "revision", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_commit, "oid") };
          const _p$58 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_hunk, "title"))}\n${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_note, "value"))}`;
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$44, [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$45, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$46, _tmp$47, { _0: "body", _1: _p$58 }], 3))]), _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "status"), _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "workspaceId", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "workspace") }, { _0: "path", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(item_8351, "title") }, { _0: "revision", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_commit, "oid") }], 3))]);
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        };
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_section, "append", [v_note, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$43, [_p$55, _p$56])]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_anchors.val, "push", [v_section]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_view.val, "append", [v_section]);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$29, "forEach", [_p$26]);
      if (_bind$24.$tag === 1) {
        const _ok = _bind$24;
        _ok._0;
      } else {
        return _bind$24;
      }
      _tmp$26 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _tmp$27 = v_button.val;
  const _p$23 = "Next unviewed";
  const _p$24 = () => {
    let v_offset = 1;
    while (true) {
      const _p$25 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_offset, _M0FP36vectie14moondesk_2dweb6bridge3get(v_anchors.val, "length"), "<=");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$25)) {
        const _p$26 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3add(v_selected.val, v_offset)), _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_anchors.val, "length")));
        const v_next = _p$26;
        const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_anchors.val, _M0FP36vectie14moondesk_2dweb6bridge4text(v_next)), "classList");
        const _p$27 = "viewed";
        const _p$28 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$28, "contains", [_p$27]));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$28)) {
          v_selected.val = v_next;
          v_selected.val;
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_navigate.val, [0]);
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        }
        v_offset = _M0FP36vectie14moondesk_2dweb6bridge3add(v_offset, 1);
        v_offset;
        continue;
      } else {
        break;
      }
    }
    const _tmp$28 = v_message.val;
    const _p$25 = "All displayed changes are marked viewed.";
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$28, [v_state, _p$25]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$27, [_p$23, _p$24]);
  let _tmp$28;
  if (_bind$21.$tag === 1) {
    const _ok = _bind$21;
    _tmp$28 = _ok._0;
  } else {
    return _bind$21;
  }
  const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_toolbar, "append", [_tmp$28]);
  if (_bind$22.$tag === 1) {
    const _ok = _bind$22;
    _ok._0;
  } else {
    return _bind$22;
  }
  const _tmp$29 = v_count.val;
  const _p$25 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_anchors.val, "length"))} changes across ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_files, "length"))} files`;
  _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$29, "textContent", _p$25);
  const _p$26 = `moondesk.review.position:${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "workspace"))}:${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_commit, "oid"))}`;
  const v_position_key = _p$26;
  const v_position = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
  const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
    v_position.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_storage_read.val, [v_position_key]), () => {
      const _p$27 = "{}";
      return _p$27;
    })]);
    v_position.val;
    return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
  });
  if (_bind$23.$tag === 1) {
    const _Ok = _bind$23;
    const _x = _Ok._0;
    if (_x.$tag === 1) {
      const _Some = _x;
      const _result = _Some._0;
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
    }
  }
  const _tmp$30 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_view.val, "classList");
  const _p$27 = "split";
  const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_position.val, "split")]);
  let _tmp$31;
  if (_bind$24.$tag === 1) {
    const _ok = _bind$24;
    _tmp$31 = _ok._0;
  } else {
    return _bind$24;
  }
  const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$30, "toggle", [_p$27, _tmp$31]);
  if (_bind$25.$tag === 1) {
    const _ok = _bind$25;
    _ok._0;
  } else {
    return _bind$25;
  }
  const _tmp$32 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_view.val, "classList");
  const _p$28 = "tokens";
  const _bind$26 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_position.val, "tokens")]);
  let _tmp$33;
  if (_bind$26.$tag === 1) {
    const _ok = _bind$26;
    _tmp$33 = _ok._0;
  } else {
    return _bind$26;
  }
  const _bind$27 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$32, "toggle", [_p$28, _tmp$33]);
  if (_bind$27.$tag === 1) {
    const _ok = _bind$27;
    _ok._0;
  } else {
    return _bind$27;
  }
  const _tmp$34 = v_mode.val;
  let _tmp$35;
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_position.val, "split"))) {
    const _p$29 = "Unified";
    _tmp$35 = _p$29;
  } else {
    const _p$29 = "Side by side";
    _tmp$35 = _p$29;
  }
  _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$34, "textContent", _tmp$35);
  const _tmp$36 = v_tokens.val;
  const _p$29 = "aria-pressed";
  const _tmp$37 = _M0FP36vectie14moondesk_2dweb6bridge6global("String");
  const _bind$28 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_position.val, "tokens")]);
  let _tmp$38;
  if (_bind$28.$tag === 1) {
    const _ok = _bind$28;
    _tmp$38 = _ok._0;
  } else {
    return _bind$28;
  }
  const _bind$29 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$37, [_tmp$38]);
  let _tmp$39;
  if (_bind$29.$tag === 1) {
    const _ok = _bind$29;
    _tmp$39 = _ok._0;
  } else {
    return _bind$29;
  }
  const _bind$30 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$36, "setAttribute", [_p$29, _tmp$39]);
  if (_bind$30.$tag === 1) {
    const _ok = _bind$30;
    _ok._0;
  } else {
    return _bind$30;
  }
  const _tmp$40 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "detail");
  const _bind$31 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_position.val, "scrollTop")]);
  let _tmp$41;
  if (_bind$31.$tag === 1) {
    const _ok = _bind$31;
    _tmp$41 = _ok._0;
  } else {
    return _bind$31;
  }
  _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$40, "scrollTop", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_tmp$41, () => 0));
  const _tmp$42 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "detail");
  const _p$30 = () => {
    const _tmp$43 = v_storage_write.val;
    const _tmp$44 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
    const _tmp$45 = { _0: "scrollTop", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "detail"), "scrollTop") };
    const _tmp$46 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_view.val, "classList");
    const _p$31 = "split";
    const _tmp$47 = { _0: "split", _1: _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$46, "contains", [_p$31]) };
    const _tmp$48 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_view.val, "classList");
    const _p$32 = "tokens";
    return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$43, [v_position_key, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$44, "stringify", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$45, _tmp$47, { _0: "tokens", _1: _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$48, "contains", [_p$32]) }], 3))])]);
  };
  _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$42, "onscroll", _p$30);
  const _tmp$43 = v_message.val;
  let _tmp$44;
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_files, "length"))) {
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_commit, "finding"))) {
      const _p$31 = "Current file changes since the reviewed revision. Inspect these before marking the finding verified.";
      _tmp$44 = _p$31;
    } else {
      const _p$31 = "Commit changes loaded. This view does not change your working files.";
      _tmp$44 = _p$31;
    }
  } else {
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_commit, "finding"))) {
      const _p$31 = "No changes in this file since the reviewed revision.";
      _tmp$44 = _p$31;
    } else {
      const _p$31 = "This comparison has no text changes.";
      _tmp$44 = _p$31;
    }
  }
  const _bind$32 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$43, [v_state, _tmp$44]);
  if (_bind$32.$tag === 1) {
    const _ok = _bind$32;
    _ok._0;
  } else {
    return _bind$32;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS924(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_result = _State_0._3;
      const v_state = _State_0._2;
      const v_message = _State_0._1;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_message.val, [v_state, _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_result, "output"), () => {
        const _p$2 = "Repository updated";
        return _p$2;
      })]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$2 = "[data-testid=\"mooncode-git-refresh\"]";
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "querySelector", [_p$2]);
      let _tmp$4;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$4 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge19checked__method__if(_tmp$4, "click", []);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._5;
      const _cont = _State_1._4;
      const v_state = _State_1._3;
      const v_load_repository = _State_1._2;
      const v_message = _State_1._1;
      const _cont_param = _State_1._0;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_load_repository.val, [v_state]);
      let _tmp$3;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$3, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$5 = _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS924(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS6628State__0(_cont_param$2, v_message, v_state, _cont_param));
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
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS6628State__0(_payload, v_message, v_state, _cont_param);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS925(_state) {
  const _State_0 = _state;
  const v_worktree = _State_0._1;
  const _cont_param = _State_0._0;
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_worktree.val, "disabled", false);
  if (_cont_param.$tag === 1) {
  } else {
    const _Err = _cont_param;
    const _cause = _Err._0;
    _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_cause);
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS926(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_result = _State_0._3;
      const v_state = _State_0._2;
      const v_message = _State_0._1;
      const _tmp$3 = v_message.val;
      const _p$2 = `Worktree created for ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_result, "branch"))}. Open it below to start coding.`;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [v_state, _p$2]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._5;
      const _cont = _State_1._4;
      const v_state = _State_1._3;
      const v_load_repository = _State_1._2;
      const v_message = _State_1._1;
      const _cont_param = _State_1._0;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_load_repository.val, [v_state]);
      let _tmp$3;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$3, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$5 = _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS926(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS6978State__0(_cont_param$2, v_message, v_state, _cont_param));
          let _bind$6;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _bind$6 = _ok._0;
          } else {
            const _err$2 = _bind$5;
            _err = _err$2._0;
            break _L;
          }
          if (_bind$6 === undefined) {
            return;
          } else {
            const _Some = _bind$6;
            const _payload = _Some;
            _cont(_payload);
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
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS6978State__0(_payload, v_message, v_state, _cont_param);
        continue;
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS927(_state) {
  const _State_0 = _state;
  const v_save = _State_0._1;
  const _cont_param = _State_0._0;
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_save.val, "disabled", false);
  if (_cont_param.$tag === 1) {
  } else {
    const _Err = _cont_param;
    const _cause = _Err._0;
    _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_cause);
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS928(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_result = _State_0._3;
      const v_state = _State_0._2;
      const v_message = _State_0._1;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_message.val, [v_state, _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_result, "output"), () => {
        const _p$2 = "Commit created.";
        return _p$2;
      })]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$2 = "[data-testid=\"mooncode-git-refresh\"]";
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "querySelector", [_p$2]);
      let _tmp$4;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$4 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge19checked__method__if(_tmp$4, "click", []);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._7;
      const _cont = _State_1._6;
      const v_key = _State_1._5;
      const v_state = _State_1._4;
      const v_load_repository = _State_1._3;
      const v_message = _State_1._2;
      const v_storage_write = _State_1._1;
      const _cont_param = _State_1._0;
      const _tmp$3 = v_storage_write.val;
      const _p$2 = "";
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [v_key, _p$2]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_load_repository.val, [v_state]);
      let _tmp$4;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$4 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$4, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$6 = _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS928(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS7438State__0(_cont_param$2, v_message, v_state, _cont_param));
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
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS7438State__0(_payload, v_message, v_state, _cont_param);
        continue;
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS929(_state) {
  const _State_0 = _state;
  const v_save = _State_0._14;
  const v_worktree = _State_0._13;
  const v_branch = _State_0._12;
  const v_generation = _State_0._11;
  const v_state = _State_0._10;
  const v_load_repository = _State_0._9;
  const v_show_commit = _State_0._8;
  const v_run = _State_0._7;
  const v_message = _State_0._6;
  const v_request = _State_0._5;
  const v_storage_write = _State_0._4;
  const v_storage_read = _State_0._3;
  const v_button = _State_0._2;
  const v_element = _State_0._1;
  const _cont_param = _State_0._0;
  const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_generation.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "generation"));
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$2)) {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
  }
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "list"), "replaceChildren", []);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "detail");
  const _tmp$3 = v_element.val;
  const _p$3 = "h4";
  const _p$4 = `Repository · ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "repository"), "branch"), () => {
    const _p$5 = "Detached HEAD";
    return _p$5;
  }))}`;
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [_p$3, _p$4]);
  let _tmp$4;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _tmp$4 = _ok._0;
  } else {
    return _bind$4;
  }
  const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$2, "replaceChildren", [_tmp$4]);
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _ok._0;
  } else {
    return _bind$5;
  }
  const _tmp$5 = v_element.val;
  const _p$5 = "select";
  const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$5, [_p$5]);
  let _tmp$6;
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _tmp$6 = _ok._0;
  } else {
    return _bind$6;
  }
  v_branch.val = _tmp$6;
  const _tmp$7 = v_branch.val;
  const _p$6 = "aria-label";
  const _p$7 = "Choose branch or comparison base";
  const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$7, "setAttribute", [_p$6, _p$7]);
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _ok._0;
  } else {
    return _bind$7;
  }
  const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "branches"));
  const _bind$9 = _bind$8.len;
  const _bind$10 = _bind$8.buf;
  let _tmp$8 = 0;
  while (true) {
    const _ = _tmp$8;
    if (_ < _bind$9) {
      const item_14089 = _bind$10[_];
      const _tmp$9 = v_element.val;
      const _p$8 = "option";
      const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$9, [_p$8, item_14089]);
      let v_option;
      if (_bind$11.$tag === 1) {
        const _ok = _bind$11;
        v_option = _ok._0;
      } else {
        return _bind$11;
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_option, "value", item_14089);
      const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_branch.val, "append", [v_option]);
      if (_bind$12.$tag === 1) {
        const _ok = _bind$12;
        _ok._0;
      } else {
        return _bind$12;
      }
      _tmp$8 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$8 = (v_action, v_value) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$9 = v_message.val;
    const _p$9 = "Updating repository…";
    const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$9, [v_state, _p$9]);
    if (_bind$11.$tag === 1) {
      const _ok = _bind$11;
      _ok._0;
    } else {
      return _bind$11;
    }
    const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_request.val, [v_state, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "action", _1: v_action }, { _0: "value", _1: v_value }], 2))]);
    let _tmp$10;
    if (_bind$12.$tag === 1) {
      const _ok = _bind$12;
      _tmp$10 = _ok._0;
    } else {
      return _bind$12;
    }
    const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$10, (_cont_param$2) => {
      let _err;
      _L: {
        const _bind$14 = _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS924(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS6628State__1(_cont_param$2, v_message, v_load_repository, v_state, _cont, _err_cont));
        let _tmp$11;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$11 = _ok._0;
        } else {
          const _err$2 = _bind$14;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$12 = _tmp$11;
        if (_tmp$12.$tag === 1) {
          const _Some = _tmp$12;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$11;
    if (_bind$13.$tag === 1) {
      const _ok = _bind$13;
      _tmp$11 = _ok._0;
    } else {
      return _bind$13;
    }
    const _tmp$12 = _tmp$11;
    if (_tmp$12.$tag === 1) {
      const _Some = _tmp$12;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS924(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS6628State__1(_payload, v_message, v_load_repository, v_state, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  const v_operation = _p$8;
  const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "list");
  const _tmp$10 = v_branch.val;
  const _tmp$11 = v_button.val;
  const _p$9 = "Compare with this base";
  const _p$10 = () => {
    const _tmp$12 = v_show_commit.val;
    const _tmp$13 = { _0: "base", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_branch.val, "value") };
    const _tmp$14 = { _0: "oid", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_branch.val, "value") };
    const _p$11 = `Changes since ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_branch.val, "value"))}`;
    const _tmp$15 = { _0: "subject", _1: _p$11 };
    const _p$12 = "Current branch";
    const _tmp$16 = { _0: "author", _1: _p$12 };
    const _p$13 = "";
    return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$12, [v_state, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$13, _tmp$14, _tmp$15, _tmp$16, { _0: "date", _1: _p$13 }], 5))]);
  };
  const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$11, [_p$9, _p$10]);
  let _tmp$12;
  if (_bind$11.$tag === 1) {
    const _ok = _bind$11;
    _tmp$12 = _ok._0;
  } else {
    return _bind$11;
  }
  const _tmp$13 = _tmp$12;
  const _tmp$14 = v_button.val;
  const _p$11 = "Switch branch";
  const _p$12 = () => {
    const _tmp$15 = v_run.val;
    const _p$13 = () => {
      const _p$14 = "switch";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_operation, [_p$14, _M0FP36vectie14moondesk_2dweb6bridge3get(v_branch.val, "value")]);
    };
    return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$15, [v_state, _p$13]);
  };
  const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$14, [_p$11, _p$12]);
  let _tmp$15;
  if (_bind$12.$tag === 1) {
    const _ok = _bind$12;
    _tmp$15 = _ok._0;
  } else {
    return _bind$12;
  }
  const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$9, "append", [_tmp$10, _tmp$13, _tmp$15]);
  if (_bind$13.$tag === 1) {
    const _ok = _bind$13;
    _ok._0;
  } else {
    return _bind$13;
  }
  const _tmp$16 = v_element.val;
  const _p$13 = "input";
  const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$16, [_p$13]);
  let v_new_branch;
  if (_bind$14.$tag === 1) {
    const _ok = _bind$14;
    v_new_branch = _ok._0;
  } else {
    return _bind$14;
  }
  const _p$14 = "New branch name";
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_new_branch, "placeholder", _p$14);
  const _p$15 = "aria-label";
  const _p$16 = "New branch name";
  const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_new_branch, "setAttribute", [_p$15, _p$16]);
  if (_bind$15.$tag === 1) {
    const _ok = _bind$15;
    _ok._0;
  } else {
    return _bind$15;
  }
  const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "list");
  const _tmp$18 = v_button.val;
  const _p$17 = "Create and switch branch";
  const _p$18 = () => {
    const _tmp$19 = v_run.val;
    const _p$19 = () => {
      const _p$20 = "branch";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_operation, [_p$20, _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_new_branch, "value"), "trim", [])]);
    };
    return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$19, [v_state, _p$19]);
  };
  const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$18, [_p$17, _p$18]);
  let _tmp$19;
  if (_bind$16.$tag === 1) {
    const _ok = _bind$16;
    _tmp$19 = _ok._0;
  } else {
    return _bind$16;
  }
  const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$17, "append", [v_new_branch, _tmp$19]);
  if (_bind$17.$tag === 1) {
    const _ok = _bind$17;
    _ok._0;
  } else {
    return _bind$17;
  }
  const _tmp$20 = v_button.val;
  const _p$19 = "Create isolated worktree";
  const _p$20 = () => {
    const _tmp$21 = v_run.val;
    const _p$21 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
      const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_new_branch, "value"), "trim", []);
      let _tmp$22;
      if (_bind$18.$tag === 1) {
        const _ok = _bind$18;
        _tmp$22 = _ok._0;
      } else {
        return _bind$18;
      }
      const _p$22 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$22);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$22)) {
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_new_branch, "focus", []);
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _ok._0;
        } else {
          return _bind$19;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_worktree.val, "disabled", true);
      const _tmp$23 = v_message.val;
      const _p$23 = "Creating a worktree from the current commit…";
      const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$23, [v_state, _p$23]);
      if (_bind$19.$tag === 1) {
        const _ok = _bind$19;
        _ok._0;
      } else {
        return _bind$19;
      }
      const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
        const _tmp$24 = v_request.val;
        const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        const _p$24 = "worktree";
        const _tmp$26 = { _0: "action", _1: _p$24 };
        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_new_branch, "value"), "trim", []);
        let _tmp$27;
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _tmp$27 = _ok._0;
        } else {
          return _bind$21;
        }
        const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$24, [v_state, _tmp$25, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$26, { _0: "value", _1: _tmp$27 }], 2))]);
        let _tmp$28;
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _tmp$28 = _ok._0;
        } else {
          return _bind$22;
        }
        const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$28, (_cont_param$2) => {
          let _err;
          _L: {
            const _bind$24 = _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS926(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS6978State__1(_cont_param$2, v_message, v_load_repository, v_state, _cont$2, _err_cont$2));
            let _bind$25;
            if (_bind$24.$tag === 1) {
              const _ok = _bind$24;
              _bind$25 = _ok._0;
            } else {
              const _err$2 = _bind$24;
              _err = _err$2._0;
              break _L;
            }
            if (_bind$25 === undefined) {
              return;
            } else {
              const _Some = _bind$25;
              const _payload = _Some;
              _cont$2(_payload);
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$29;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _tmp$29 = _ok._0;
        } else {
          return _bind$23;
        }
        const _tmp$30 = _tmp$29;
        if (_tmp$30.$tag === 1) {
          const _Some = _tmp$30;
          const _payload = _Some._0;
          return _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS926(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS6978State__1(_payload, v_message, v_load_repository, v_state, _cont$2, _err_cont$2));
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$21 = _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS925(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS6938State__0(_cont_param$2, v_worktree));
          let _tmp$24;
          if (_bind$21.$tag === 1) {
            const _ok = _bind$21;
            _tmp$24 = _ok._0;
          } else {
            const _err$2 = _bind$21;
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
        return _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS925(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS6938State__0(_payload, v_worktree));
      }
    });
    return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$21, [v_state, _p$21]);
  };
  const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$20, [_p$19, _p$20]);
  let _tmp$21;
  if (_bind$18.$tag === 1) {
    const _ok = _bind$18;
    _tmp$21 = _ok._0;
  } else {
    return _bind$18;
  }
  v_worktree.val = _tmp$21;
  const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "list");
  const _tmp$23 = v_worktree.val;
  const _tmp$24 = v_element.val;
  const _p$21 = "p";
  const _p$22 = "An isolated worktree starts from the current commit. Uncommitted edits stay in this book.";
  const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$24, [_p$21, _p$22]);
  let _tmp$25;
  if (_bind$19.$tag === 1) {
    const _ok = _bind$19;
    _tmp$25 = _ok._0;
  } else {
    return _bind$19;
  }
  const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$22, "append", [_tmp$23, _tmp$25]);
  if (_bind$20.$tag === 1) {
    const _ok = _bind$20;
    _ok._0;
  } else {
    return _bind$20;
  }
  const _tmp$26 = v_element.val;
  const _p$23 = "section";
  const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$26, [_p$23]);
  let v_changes;
  if (_bind$21.$tag === 1) {
    const _ok = _bind$21;
    v_changes = _ok._0;
  } else {
    return _bind$21;
  }
  const _tmp$27 = v_element.val;
  const _p$24 = "h5";
  const _p$25 = "Stage changes";
  const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$27, [_p$24, _p$25]);
  let _tmp$28;
  if (_bind$22.$tag === 1) {
    const _ok = _bind$22;
    _tmp$28 = _ok._0;
  } else {
    return _bind$22;
  }
  const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_changes, "append", [_tmp$28]);
  if (_bind$23.$tag === 1) {
    const _ok = _bind$23;
    _ok._0;
  } else {
    return _bind$23;
  }
  const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "repository"), "changes"), () => _M0FP36vectie14moondesk_2dweb6bridge4list([])));
  const _bind$25 = _bind$24.len;
  const _bind$26 = _bind$24.buf;
  let _tmp$29 = 0;
  while (true) {
    const _ = _tmp$29;
    if (_ < _bind$25) {
      const item_15841 = _bind$26[_];
      const _tmp$30 = v_element.val;
      const _p$26 = "div";
      const _p$27 = "";
      const _p$28 = "review-workflow-toolbar";
      const _bind$27 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$30, [_p$26, _p$27, _p$28]);
      let v_row;
      if (_bind$27.$tag === 1) {
        const _ok = _bind$27;
        v_row = _ok._0;
      } else {
        return _bind$27;
      }
      const _tmp$31 = v_element.val;
      const _p$29 = "span";
      const _bind$28 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$31, [_p$29, _M0FP36vectie14moondesk_2dweb6bridge3get(item_15841, "path")]);
      let _tmp$32;
      if (_bind$28.$tag === 1) {
        const _ok = _bind$28;
        _tmp$32 = _ok._0;
      } else {
        return _bind$28;
      }
      const _bind$29 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_row, "append", [_tmp$32]);
      if (_bind$29.$tag === 1) {
        const _ok = _bind$29;
        _ok._0;
      } else {
        return _bind$29;
      }
      const _tmp$33 = _M0FP36vectie14moondesk_2dweb6bridge3get(item_15841, "worktree_status");
      const _p$30 = " ";
      const _p$31 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$33, _p$30);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$31)) {
        const _tmp$34 = v_button.val;
        const _p$32 = "Stage";
        const _p$33 = () => {
          const _tmp$35 = v_run.val;
          const _p$34 = () => {
            const _p$35 = "stage";
            return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_operation, [_p$35, _M0FP36vectie14moondesk_2dweb6bridge3get(item_15841, "path")]);
          };
          return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$35, [v_state, _p$34]);
        };
        const _bind$30 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$34, [_p$32, _p$33]);
        let _tmp$35;
        if (_bind$30.$tag === 1) {
          const _ok = _bind$30;
          _tmp$35 = _ok._0;
        } else {
          return _bind$30;
        }
        const _bind$31 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_row, "append", [_tmp$35]);
        if (_bind$31.$tag === 1) {
          const _ok = _bind$31;
          _ok._0;
        } else {
          return _bind$31;
        }
      }
      const _p$32 = " ";
      const _p$33 = "?";
      const _bind$30 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$32, _p$33]), "includes", [_M0FP36vectie14moondesk_2dweb6bridge3get(item_15841, "index_status")]);
      let _tmp$34;
      if (_bind$30.$tag === 1) {
        const _ok = _bind$30;
        _tmp$34 = _ok._0;
      } else {
        return _bind$30;
      }
      const _p$34 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$34);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$34)) {
        const _tmp$35 = v_button.val;
        const _p$35 = "Unstage";
        const _p$36 = () => {
          const _tmp$36 = v_run.val;
          const _p$37 = () => {
            const _p$38 = "unstage";
            return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_operation, [_p$38, _M0FP36vectie14moondesk_2dweb6bridge3get(item_15841, "path")]);
          };
          return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$36, [v_state, _p$37]);
        };
        const _bind$31 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$35, [_p$35, _p$36]);
        let _tmp$36;
        if (_bind$31.$tag === 1) {
          const _ok = _bind$31;
          _tmp$36 = _ok._0;
        } else {
          return _bind$31;
        }
        const _bind$32 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_row, "append", [_tmp$36]);
        if (_bind$32.$tag === 1) {
          const _ok = _bind$32;
          _ok._0;
        } else {
          return _bind$32;
        }
      }
      const _bind$31 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_changes, "append", [v_row]);
      if (_bind$31.$tag === 1) {
        const _ok = _bind$31;
        _ok._0;
      } else {
        return _bind$31;
      }
      _tmp$29 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$26 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "repository"), "changes"), "length"));
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$26)) {
    const _tmp$30 = v_element.val;
    const _p$27 = "p";
    const _p$28 = "No uncommitted changes.";
    const _bind$27 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$30, [_p$27, _p$28]);
    let _tmp$31;
    if (_bind$27.$tag === 1) {
      const _ok = _bind$27;
      _tmp$31 = _ok._0;
    } else {
      return _bind$27;
    }
    const _bind$28 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_changes, "append", [_tmp$31]);
    if (_bind$28.$tag === 1) {
      const _ok = _bind$28;
      _ok._0;
    } else {
      return _bind$28;
    }
  }
  const _tmp$30 = v_element.val;
  const _p$27 = "textarea";
  const _bind$27 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$30, [_p$27]);
  let v_commit;
  if (_bind$27.$tag === 1) {
    const _ok = _bind$27;
    v_commit = _ok._0;
  } else {
    return _bind$27;
  }
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_commit, "rows", 3);
  const _p$28 = "Commit message";
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_commit, "placeholder", _p$28);
  const _p$29 = "aria-label";
  const _p$30 = "Commit message for staged changes";
  const _bind$28 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_commit, "setAttribute", [_p$29, _p$30]);
  if (_bind$28.$tag === 1) {
    const _ok = _bind$28;
    _ok._0;
  } else {
    return _bind$28;
  }
  const _p$31 = `moondesk.review.commit:${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "workspace"))}`;
  const v_key = _p$31;
  const _bind$29 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_storage_read.val, [v_key]);
  let _tmp$31;
  if (_bind$29.$tag === 1) {
    const _ok = _bind$29;
    _tmp$31 = _ok._0;
  } else {
    return _bind$29;
  }
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_commit, "value", _tmp$31);
  const _p$32 = "input";
  const _p$33 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_storage_write.val, [v_key, _M0FP36vectie14moondesk_2dweb6bridge3get(v_commit, "value")]);
  const _bind$30 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_commit, "addEventListener", [_p$32, _p$33]);
  if (_bind$30.$tag === 1) {
    const _ok = _bind$30;
    _ok._0;
  } else {
    return _bind$30;
  }
  const _tmp$32 = v_button.val;
  const _p$34 = "Commit staged changes";
  const _p$35 = () => {
    const _tmp$33 = v_run.val;
    const _p$36 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
      const _bind$31 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_commit, "value"), "trim", []);
      let _tmp$34;
      if (_bind$31.$tag === 1) {
        const _ok = _bind$31;
        _tmp$34 = _ok._0;
      } else {
        return _bind$31;
      }
      const _p$37 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$34);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$37)) {
        const _bind$32 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_commit, "focus", []);
        if (_bind$32.$tag === 1) {
          const _ok = _bind$32;
          _ok._0;
        } else {
          return _bind$32;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_save.val, "disabled", true);
      const _bind$32 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
        const _tmp$35 = v_request.val;
        const _tmp$36 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        const _p$38 = "commit";
        const _bind$33 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$35, [v_state, _tmp$36, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "action", _1: _p$38 }, { _0: "value", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_commit, "value") }], 2))]);
        let _tmp$37;
        if (_bind$33.$tag === 1) {
          const _ok = _bind$33;
          _tmp$37 = _ok._0;
        } else {
          return _bind$33;
        }
        const _bind$34 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$37, (_cont_param$2) => {
          let _err;
          _L: {
            const _bind$35 = _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS928(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS7438State__1(_cont_param$2, v_storage_write, v_message, v_load_repository, v_state, v_key, _cont$2, _err_cont$2));
            let _bind$36;
            if (_bind$35.$tag === 1) {
              const _ok = _bind$35;
              _bind$36 = _ok._0;
            } else {
              const _err$2 = _bind$35;
              _err = _err$2._0;
              break _L;
            }
            if (_bind$36 === undefined) {
              return;
            } else {
              const _Some = _bind$36;
              const _payload = _Some;
              _cont$2(_payload);
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$38;
        if (_bind$34.$tag === 1) {
          const _ok = _bind$34;
          _tmp$38 = _ok._0;
        } else {
          return _bind$34;
        }
        const _tmp$39 = _tmp$38;
        if (_tmp$39.$tag === 1) {
          const _Some = _tmp$39;
          const _payload = _Some._0;
          return _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS928(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS7438State__1(_payload, v_storage_write, v_message, v_load_repository, v_state, v_key, _cont$2, _err_cont$2));
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$33 = _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS927(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS7398State__0(_cont_param$2, v_save));
          let _tmp$35;
          if (_bind$33.$tag === 1) {
            const _ok = _bind$33;
            _tmp$35 = _ok._0;
          } else {
            const _err$2 = _bind$33;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$36 = _tmp$35;
          if (_tmp$36.$tag === 1) {
            const _Some = _tmp$36;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _bind$33;
      if (_bind$32.$tag === 1) {
        const _ok = _bind$32;
        _bind$33 = _ok._0;
      } else {
        return _bind$32;
      }
      if (_bind$33 === undefined) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      } else {
        const _Some = _bind$33;
        const _payload = _Some;
        return _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS927(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS7398State__0(_payload, v_save));
      }
    });
    return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$33, [v_state, _p$36]);
  };
  const _bind$31 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$32, [_p$34, _p$35]);
  let _tmp$33;
  if (_bind$31.$tag === 1) {
    const _ok = _bind$31;
    _tmp$33 = _ok._0;
  } else {
    return _bind$31;
  }
  v_save.val = _tmp$33;
  const _bind$32 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_changes, "append", [v_commit, v_save.val]);
  if (_bind$32.$tag === 1) {
    const _ok = _bind$32;
    _ok._0;
  } else {
    return _bind$32;
  }
  const _tmp$34 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "detail");
  const _tmp$35 = v_element.val;
  const _p$36 = "h5";
  const _p$37 = "Worktrees";
  const _bind$33 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$35, [_p$36, _p$37]);
  let _tmp$36;
  if (_bind$33.$tag === 1) {
    const _ok = _bind$33;
    _tmp$36 = _ok._0;
  } else {
    return _bind$33;
  }
  const _bind$34 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$34, "append", [v_changes, _tmp$36]);
  if (_bind$34.$tag === 1) {
    const _ok = _bind$34;
    _ok._0;
  } else {
    return _bind$34;
  }
  const _bind$35 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "worktrees"));
  const _bind$36 = _bind$35.len;
  const _bind$37 = _bind$35.buf;
  let _tmp$37 = 0;
  while (true) {
    const _ = _tmp$37;
    if (_ < _bind$36) {
      const item_17299 = _bind$37[_];
      const _tmp$38 = v_element.val;
      const _p$38 = "div";
      const _p$39 = "";
      const _p$40 = "review-workflow-worktree";
      const _bind$38 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$38, [_p$38, _p$39, _p$40]);
      let v_row;
      if (_bind$38.$tag === 1) {
        const _ok = _bind$38;
        v_row = _ok._0;
      } else {
        return _bind$38;
      }
      const _tmp$39 = v_element.val;
      const _p$41 = "strong";
      const _tmp$40 = _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(item_17299, "branch"), () => {
        const _p$42 = "Detached HEAD";
        return _p$42;
      }));
      let _tmp$41;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(item_17299, "current"))) {
        const _p$42 = " · current";
        _tmp$41 = _p$42;
      } else {
        const _p$42 = "";
        _tmp$41 = _p$42;
      }
      const _p$42 = `${_tmp$40}${_M0FP36vectie14moondesk_2dweb6bridge4text(_tmp$41)}`;
      const _bind$39 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$39, [_p$41, _p$42]);
      let _tmp$42;
      if (_bind$39.$tag === 1) {
        const _ok = _bind$39;
        _tmp$42 = _ok._0;
      } else {
        return _bind$39;
      }
      const _tmp$43 = _tmp$42;
      const _tmp$44 = v_element.val;
      const _p$43 = "p";
      const _bind$40 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$44, [_p$43, _M0FP36vectie14moondesk_2dweb6bridge3get(item_17299, "path")]);
      let _tmp$45;
      if (_bind$40.$tag === 1) {
        const _ok = _bind$40;
        _tmp$45 = _ok._0;
      } else {
        return _bind$40;
      }
      const _bind$41 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_row, "append", [_tmp$43, _tmp$45]);
      if (_bind$41.$tag === 1) {
        const _ok = _bind$41;
        _ok._0;
      } else {
        return _bind$41;
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge3get(item_17299, "workspace_id"), () => {
        const _p$44 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(item_17299, "current"));
        return _p$44;
      }))) {
        const _tmp$46 = v_button.val;
        const _p$44 = "Open book";
        const _p$45 = () => {
          const _tmp$47 = _M0FP36vectie14moondesk_2dweb6bridge6global("globalThis");
          const _tmp$48 = _M0FP36vectie14moondesk_2dweb6bridge6global("CustomEvent");
          const _p$46 = "moondesk:open-workspace";
          return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$47, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$48, [_p$46, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "detail", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "workspaceId", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(item_17299, "workspace_id") }], 1)) }], 1))])]);
        };
        const _bind$42 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$46, [_p$44, _p$45]);
        let _tmp$47;
        if (_bind$42.$tag === 1) {
          const _ok = _bind$42;
          _tmp$47 = _ok._0;
        } else {
          return _bind$42;
        }
        const _bind$43 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_row, "append", [_tmp$47]);
        if (_bind$43.$tag === 1) {
          const _ok = _bind$43;
          _ok._0;
        } else {
          return _bind$43;
        }
      } else {
        const _p$44 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(item_17299, "workspace_id"));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$44)) {
          const _tmp$46 = v_element.val;
          const _p$45 = "span";
          const _p$46 = "This worktree is outside the book library.";
          const _bind$42 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$46, [_p$45, _p$46]);
          let _tmp$47;
          if (_bind$42.$tag === 1) {
            const _ok = _bind$42;
            _tmp$47 = _ok._0;
          } else {
            return _bind$42;
          }
          const _bind$43 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_row, "append", [_tmp$47]);
          if (_bind$43.$tag === 1) {
            const _ok = _bind$43;
            _ok._0;
          } else {
            return _bind$43;
          }
        }
      }
      const _bind$42 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "detail"), "append", [v_row]);
      if (_bind$42.$tag === 1) {
        const _ok = _bind$42;
        _ok._0;
      } else {
        return _bind$42;
      }
      _tmp$37 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _tmp$38 = v_message.val;
  const _p$38 = "Choose changes to stage, a branch to compare, or a worktree to open.";
  const _bind$38 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$38, [v_state, _p$38]);
  if (_bind$38.$tag === 1) {
    const _ok = _bind$38;
    _ok._0;
  } else {
    return _bind$38;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS930(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
      case 1: {
        const _State_1 = _state$2;
        const v_session = _State_1._2;
        const v_conversations = _State_1._1;
        const _cont_param = _State_1._0;
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_conversations, "set", [v_session, _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "context"), "conversation"), () => _M0FP36vectie14moondesk_2dweb6bridge4list([]))]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS8158State__0(undefined);
        continue _L;
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont = _State_2._4;
        const _cont = _State_2._3;
        const v_session$2 = _State_2._2;
        const v_conversations$2 = _State_2._1;
        const _cont_param$2 = _State_2._0;
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$2, "ok"))) {
          const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$2, "json", []);
          let _tmp$3;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$3 = _ok._0;
          } else {
            return _bind$4;
          }
          const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$3, (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$6 = _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS930(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS8158State__1(_cont_param$3, v_conversations$2, v_session$2));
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
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS8158State__1(_payload, v_conversations$2, v_session$2);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS8158State__0(undefined);
          continue _L;
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS931(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_conversations = _State_0._11;
        const v_findings = _State_0._10;
        const v_generation = _State_0._9;
        const v_state = _State_0._8;
        const v_show_findings = _State_0._7;
        const v_show_commit = _State_0._6;
        const v_run = _State_0._5;
        const v_message = _State_0._4;
        const v_button = _State_0._3;
        const v_element = _State_0._2;
        const bindings = _State_0._1;
        const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_generation.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "generation"));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$2)) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
        }
        const _tmp$3 = v_findings.val;
        const _p$3 = (v_item) => _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "reconcileReviewFinding"), [v_item, _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(v_conversations, "get", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "sessionId")]), () => _M0FP36vectie14moondesk_2dweb6bridge4list([]))]);
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "map", [_p$3]);
        let _tmp$4;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$4 = _ok._0;
        } else {
          return _bind$3;
        }
        v_findings.val = _tmp$4;
        v_findings.val;
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("Map");
        const _tmp$6 = v_findings.val;
        const _p$4 = (v_item) => _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "id"), v_item]);
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "map", [_p$4]);
        let _tmp$7;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$7 = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$5, [_tmp$7]);
        let v_by_id;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          v_by_id = _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "saveReviewFindings");
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "readReviewFindings"), []);
        let _tmp$9;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$9 = _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$10 = _tmp$9;
        const _p$5 = (v_item) => _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(v_by_id, "get", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "id")]), () => v_item);
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$10, "map", [_p$5]);
        let _tmp$11;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$11 = _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$8, [_tmp$11]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _p$6 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_findings.val, "length"));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$6)) {
          const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "detail");
          const _tmp$13 = v_element.val;
          const _p$7 = "p";
          const _p$8 = "Use “Ask for this change” on a review note or discussion. Its coding task and resulting file changes will appear here.";
          const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$13, [_p$7, _p$8]);
          let _tmp$14;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _tmp$14 = _ok._0;
          } else {
            return _bind$9;
          }
          const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$12, "append", [_tmp$14]);
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _ok._0;
          } else {
            return _bind$10;
          }
        }
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_findings.val);
        const _bind$10 = _bind$9.len;
        const _bind$11 = _bind$9.buf;
        let _tmp$12 = 0;
        while (true) {
          const _ = _tmp$12;
          if (_ < _bind$10) {
            const item_20853 = _bind$11[_];
            const v_status = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
            const _tmp$13 = v_element.val;
            const _p$7 = "section";
            const _p$8 = "";
            const _p$9 = "review-workflow-thread";
            const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$13, [_p$7, _p$8, _p$9]);
            let v_card;
            if (_bind$12.$tag === 1) {
              const _ok = _bind$12;
              v_card = _ok._0;
            } else {
              return _bind$12;
            }
            const _tmp$14 = v_element.val;
            const _p$10 = "h5";
            const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$14, [_p$10, _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(item_20853, "path"), () => {
              const _p$11 = "Review follow-up";
              return _p$11;
            })]);
            let _tmp$15;
            if (_bind$13.$tag === 1) {
              const _ok = _bind$13;
              _tmp$15 = _ok._0;
            } else {
              return _bind$13;
            }
            const _tmp$16 = _tmp$15;
            const _tmp$17 = v_element.val;
            const _p$11 = "p";
            const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$17, [_p$11, _M0FP36vectie14moondesk_2dweb6bridge3get(item_20853, "prompt")]);
            let _tmp$18;
            if (_bind$14.$tag === 1) {
              const _ok = _bind$14;
              _tmp$18 = _ok._0;
            } else {
              return _bind$14;
            }
            const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_card, "append", [_tmp$16, _tmp$18]);
            if (_bind$15.$tag === 1) {
              const _ok = _bind$15;
              _ok._0;
            } else {
              return _bind$15;
            }
            let _tmp$19;
            const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(item_20853, "status");
            const _p$12 = "verified";
            const _p$13 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$20, _p$12);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$13)) {
              const _p$14 = "Verified by you";
              _tmp$19 = _p$14;
            } else {
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(item_20853, "commandId"))) {
                let _tmp$21;
                const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge4kind(_M0FP36vectie14moondesk_2dweb6bridge3get(item_20853, "taskStatus"));
                const _p$15 = "string";
                const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_p$14, _p$15);
                if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$16)) {
                  _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge3get(item_20853, "taskStatus");
                } else {
                  const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge3get(item_20853, "taskStatus")]);
                  if (_bind$16.$tag === 1) {
                    const _ok = _bind$16;
                    _tmp$21 = _ok._0;
                  } else {
                    return _bind$16;
                  }
                }
                const _p$17 = `Task ${_M0FP36vectie14moondesk_2dweb6bridge4text(_tmp$21)}`;
                _tmp$19 = _p$17;
              } else {
                if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(item_20853, "sessionId"))) {
                  const _p$14 = "Submitted · waiting for the conversation to record this turn";
                  _tmp$19 = _p$14;
                } else {
                  const _p$14 = "Added to draft · send it from chat to start";
                  _tmp$19 = _p$14;
                }
              }
            }
            v_status.val = _tmp$19;
            const _tmp$21 = v_element.val;
            const _p$14 = "strong";
            const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$21, [_p$14, v_status.val]);
            let _tmp$22;
            if (_bind$16.$tag === 1) {
              const _ok = _bind$16;
              _tmp$22 = _ok._0;
            } else {
              return _bind$16;
            }
            const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_card, "append", [_tmp$22]);
            if (_bind$17.$tag === 1) {
              const _ok = _bind$17;
              _ok._0;
            } else {
              return _bind$17;
            }
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(item_20853, "commandId"))) {
              const _tmp$23 = v_element.val;
              const _p$15 = "small";
              const _p$16 = `Turn ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_20853, "commandId"))}`;
              const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$23, [_p$15, _p$16]);
              let _tmp$24;
              if (_bind$18.$tag === 1) {
                const _ok = _bind$18;
                _tmp$24 = _ok._0;
              } else {
                return _bind$18;
              }
              const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_card, "append", [_tmp$24]);
              if (_bind$19.$tag === 1) {
                const _ok = _bind$19;
                _ok._0;
              } else {
                return _bind$19;
              }
            }
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(item_20853, "taskAnswer"))) {
              const _tmp$23 = v_element.val;
              const _p$15 = "details";
              const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$23, [_p$15]);
              let v_answer;
              if (_bind$18.$tag === 1) {
                const _ok = _bind$18;
                v_answer = _ok._0;
              } else {
                return _bind$18;
              }
              const _tmp$24 = v_element.val;
              const _p$16 = "summary";
              const _p$17 = "Agent response";
              const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$24, [_p$16, _p$17]);
              let _tmp$25;
              if (_bind$19.$tag === 1) {
                const _ok = _bind$19;
                _tmp$25 = _ok._0;
              } else {
                return _bind$19;
              }
              const _tmp$26 = _tmp$25;
              const _tmp$27 = v_element.val;
              const _p$18 = "p";
              let _tmp$28;
              const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge4kind(_M0FP36vectie14moondesk_2dweb6bridge3get(item_20853, "taskAnswer"));
              const _p$20 = "string";
              const _p$21 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_p$19, _p$20);
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$21)) {
                _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge3get(item_20853, "taskAnswer");
              } else {
                const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge3get(item_20853, "taskAnswer")]);
                if (_bind$20.$tag === 1) {
                  const _ok = _bind$20;
                  _tmp$28 = _ok._0;
                } else {
                  return _bind$20;
                }
              }
              const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$27, [_p$18, _tmp$28]);
              let _tmp$29;
              if (_bind$20.$tag === 1) {
                const _ok = _bind$20;
                _tmp$29 = _ok._0;
              } else {
                return _bind$20;
              }
              const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_answer, "append", [_tmp$26, _tmp$29]);
              if (_bind$21.$tag === 1) {
                const _ok = _bind$21;
                _ok._0;
              } else {
                return _bind$21;
              }
              const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_card, "append", [v_answer]);
              if (_bind$22.$tag === 1) {
                const _ok = _bind$22;
                _ok._0;
              } else {
                return _bind$22;
              }
            }
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(item_20853, "sessionId"))) {
              const _tmp$23 = v_button.val;
              const _p$15 = "Open coding conversation";
              const _p$16 = () => {
                const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge6global("globalThis");
                const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge6global("CustomEvent");
                const _p$17 = "moondesk:open-code-session";
                return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$24, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$25, [_p$17, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "detail", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "sessionId", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(item_20853, "sessionId") }], 1)) }], 1))])]);
              };
              const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$23, [_p$15, _p$16]);
              let _tmp$24;
              if (_bind$18.$tag === 1) {
                const _ok = _bind$18;
                _tmp$24 = _ok._0;
              } else {
                return _bind$18;
              }
              const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_card, "append", [_tmp$24]);
              if (_bind$19.$tag === 1) {
                const _ok = _bind$19;
                _ok._0;
              } else {
                return _bind$19;
              }
            }
            const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge9and__thenHRPC15error5Error(_M0FP36vectie14moondesk_2dweb6bridge3get(item_20853, "path"), () => {
              const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
              const _p$15 = "^[a-f0-9]{40}$";
              const _p$16 = "";
              return _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$23, [_p$15, _p$16]), "test", [_M0FP36vectie14moondesk_2dweb6bridge3get(item_20853, "revision")]);
            });
            let _tmp$23;
            if (_bind$18.$tag === 1) {
              const _ok = _bind$18;
              _tmp$23 = _ok._0;
            } else {
              return _bind$18;
            }
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$23)) {
              const _tmp$24 = v_button.val;
              const _p$15 = "Inspect resulting file changes";
              const _p$16 = () => {
                const _tmp$25 = v_show_commit.val;
                const _tmp$26 = { _0: "oid", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(item_20853, "revision") };
                const _tmp$27 = { _0: "subject", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(item_20853, "path") };
                const _p$17 = "Current file compared with reviewed revision";
                const _tmp$28 = { _0: "author", _1: _p$17 };
                const _p$18 = "";
                return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$25, [v_state, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$26, _tmp$27, _tmp$28, { _0: "date", _1: _p$18 }, { _0: "finding", _1: item_20853 }], 5))]);
              };
              const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$24, [_p$15, _p$16]);
              let _tmp$25;
              if (_bind$19.$tag === 1) {
                const _ok = _bind$19;
                _tmp$25 = _ok._0;
              } else {
                return _bind$19;
              }
              const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_card, "append", [_tmp$25]);
              if (_bind$20.$tag === 1) {
                const _ok = _bind$20;
                _ok._0;
              } else {
                return _bind$20;
              }
            }
            const _tmp$24 = v_button.val;
            let _tmp$25;
            const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge3get(item_20853, "status");
            const _p$15 = "verified";
            const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$26, _p$15);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$16)) {
              const _p$17 = "Reopen finding";
              _tmp$25 = _p$17;
            } else {
              const _p$17 = "Mark verified after review";
              _tmp$25 = _p$17;
            }
            const _tmp$27 = _tmp$25;
            const _p$17 = () => {
              const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "saveReviewFindings");
              const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "readReviewFindings"), []);
              const _p$18 = (v_item) => {
                const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "id"), _M0FP36vectie14moondesk_2dweb6bridge3get(item_20853, "id"));
                if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$19)) {
                  const object_22436 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
                  _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_22436, v_item]);
                  let _tmp$30;
                  const _tmp$31 = _M0FP36vectie14moondesk_2dweb6bridge3get(item_20853, "status");
                  const _p$20 = "verified";
                  const _p$21 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$31, _p$20);
                  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$21)) {
                    const _p$22 = "submitted";
                    _tmp$30 = _p$22;
                  } else {
                    const _p$22 = "verified";
                    _tmp$30 = _p$22;
                  }
                  _M0FP36vectie14moondesk_2dweb6bridge3put(object_22436, "status", _tmp$30);
                  return object_22436;
                } else {
                  return v_item;
                }
              };
              _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$28, [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$29, "map", [_p$18])]);
              const _tmp$30 = v_run.val;
              const _p$19 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_show_findings.val, [v_state]);
              _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$30, [v_state, _p$19]);
              return _M0FP36vectie14moondesk_2dweb6bridge7missing;
            };
            const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$24, [_tmp$27, _p$17]);
            let _tmp$28;
            if (_bind$19.$tag === 1) {
              const _ok = _bind$19;
              _tmp$28 = _ok._0;
            } else {
              return _bind$19;
            }
            const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_card, "append", [_tmp$28]);
            if (_bind$20.$tag === 1) {
              const _ok = _bind$20;
              _ok._0;
            } else {
              return _bind$20;
            }
            const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "detail"), "append", [v_card]);
            if (_bind$21.$tag === 1) {
              const _ok = _bind$21;
              _ok._0;
            } else {
              return _bind$21;
            }
            _tmp$12 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _tmp$13 = v_message.val;
        const _p$7 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_findings.val, "length"))} findings. Task status comes from the coding conversation; verification is your review decision.`;
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$13, [v_state, _p$7]);
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$for_1 = _state$2;
        const _err_cont = _$42$for_1._15;
        const _cont = _$42$for_1._14;
        const _bind$13 = _$42$for_1._13;
        const _bind$14 = _$42$for_1._12;
        const v_conversations$2 = _$42$for_1._11;
        const v_findings$2 = _$42$for_1._10;
        const v_generation$2 = _$42$for_1._9;
        const v_state$2 = _$42$for_1._8;
        const v_show_findings$2 = _$42$for_1._7;
        const v_show_commit$2 = _$42$for_1._6;
        const v_run$2 = _$42$for_1._5;
        const v_message$2 = _$42$for_1._4;
        const v_button$2 = _$42$for_1._3;
        const v_element$2 = _$42$for_1._2;
        const bindings$2 = _$42$for_1._1;
        const _ = _$42$for_1._0;
        if (_ < _bind$14) {
          const item_19872 = _bind$13[_];
          const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
            const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge6global("fetch");
            const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("encodeURIComponent"), [item_19872]);
            let _tmp$15;
            if (_bind$16.$tag === 1) {
              const _ok = _bind$16;
              _tmp$15 = _ok._0;
            } else {
              return _bind$16;
            }
            const _p$8 = `/api/mooncode/sessions/${_M0FP36vectie14moondesk_2dweb6bridge4text(_tmp$15)}/task-controls`;
            const _p$9 = "POST";
            const _tmp$16 = { _0: "method", _1: _p$9 };
            const _p$10 = "application/json";
            const _tmp$17 = { _0: "headers", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "Content-Type", _1: _p$10 }], 1)) };
            const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
            const _p$11 = "inspect";
            const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$18, "stringify", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "action", _1: _p$11 }], 1))]);
            let _tmp$19;
            if (_bind$17.$tag === 1) {
              const _ok = _bind$17;
              _tmp$19 = _ok._0;
            } else {
              return _bind$17;
            }
            const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$14, [_p$8, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$16, _tmp$17, { _0: "body", _1: _tmp$19 }], 3))]);
            let _tmp$20;
            if (_bind$18.$tag === 1) {
              const _ok = _bind$18;
              _tmp$20 = _ok._0;
            } else {
              return _bind$18;
            }
            const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$20, (_cont_param) => {
              let _err;
              _L$2: {
                const _bind$20 = _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS930(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS8158State__2(_cont_param, v_conversations$2, item_19872, _cont$2, _err_cont$2));
                let _bind$21;
                if (_bind$20.$tag === 1) {
                  const _ok = _bind$20;
                  _bind$21 = _ok._0;
                } else {
                  const _err$2 = _bind$20;
                  _err = _err$2._0;
                  break _L$2;
                }
                if (_bind$21 === undefined) {
                  return;
                } else {
                  const _Some = _bind$21;
                  const _payload = _Some;
                  _cont$2(_payload);
                  return;
                }
              }
              _err_cont$2(_err);
            }, _err_cont$2);
            let _tmp$21;
            if (_bind$19.$tag === 1) {
              const _ok = _bind$19;
              _tmp$21 = _ok._0;
            } else {
              return _bind$19;
            }
            const _tmp$22 = _tmp$21;
            if (_tmp$22.$tag === 1) {
              const _Some = _tmp$22;
              const _payload = _Some._0;
              return _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS930(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS8158State__2(_payload, v_conversations$2, item_19872, _cont$2, _err_cont$2));
            } else {
              return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
            }
          }, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$16 = _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS931(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS8108State__2(_cont_param, bindings$2, v_element$2, v_button$2, v_message$2, v_run$2, v_show_commit$2, v_show_findings$2, v_state$2, v_generation$2, v_findings$2, v_conversations$2, _, _bind$14, _bind$13, _cont, _err_cont));
              let _tmp$14;
              if (_bind$16.$tag === 1) {
                const _ok = _bind$16;
                _tmp$14 = _ok._0;
              } else {
                const _err$2 = _bind$16;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$15 = _tmp$14;
              if (_tmp$15.$tag === 1) {
                const _Some = _tmp$15;
                const _payload = _Some._0;
                _cont(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont(_err);
          }, _err_cont);
          let _bind$16;
          if (_bind$15.$tag === 1) {
            const _ok = _bind$15;
            _bind$16 = _ok._0;
          } else {
            return _bind$15;
          }
          if (_bind$16 === undefined) {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          } else {
            const _Some = _bind$16;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS8108State__2(_payload, bindings$2, v_element$2, v_button$2, v_message$2, v_run$2, v_show_commit$2, v_show_findings$2, v_state$2, v_generation$2, v_findings$2, v_conversations$2, _, _bind$14, _bind$13, _cont, _err_cont);
            continue _L;
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS8108State__0(undefined, bindings$2, v_element$2, v_button$2, v_message$2, v_run$2, v_show_commit$2, v_show_findings$2, v_state$2, v_generation$2, v_findings$2, v_conversations$2);
          continue _L;
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._16;
        const _cont$2 = _State_2._15;
        const _bind$15 = _State_2._14;
        const _bind$16 = _State_2._13;
        const _$2 = _State_2._12;
        const v_conversations$3 = _State_2._11;
        const v_findings$3 = _State_2._10;
        const v_generation$3 = _State_2._9;
        const v_state$3 = _State_2._8;
        const v_show_findings$3 = _State_2._7;
        const v_show_commit$3 = _State_2._6;
        const v_run$3 = _State_2._5;
        const v_message$3 = _State_2._4;
        const v_button$3 = _State_2._3;
        const v_element$3 = _State_2._2;
        const bindings$3 = _State_2._1;
        const _cont_param = _State_2._0;
        if (_cont_param.$tag === 1) {
          const _Ok = _cont_param;
          const _x = _Ok._0;
          if (_x.$tag === 1) {
            const _Some = _x;
            const _result = _Some._0;
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
          }
        }
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS8109_2afor__1(_$2 + 1 | 0, bindings$3, v_element$3, v_button$3, v_message$3, v_run$3, v_show_commit$3, v_show_findings$3, v_state$3, v_generation$3, v_findings$3, v_conversations$3, _bind$16, _bind$15, _cont$2, _err_cont$2);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS932(_state) {
  const _State_0 = _state;
  const v_generation = _State_0._9;
  const v_append = _State_0._8;
  const v_state = _State_0._7;
  const v_load_history = _State_0._6;
  const v_show_commit = _State_0._5;
  const v_run = _State_0._4;
  const v_message = _State_0._3;
  const v_button = _State_0._2;
  const v_element = _State_0._1;
  const _cont_param = _State_0._0;
  const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_generation.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "generation"));
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$2)) {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
  }
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "commits", _M0FP36vectie14moondesk_2dweb6bridge5truth(v_append) ? _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "commits")]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "commits")])])) : _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "commits"));
  const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_append);
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$3)) {
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "detail");
    const _tmp$3 = v_element.val;
    const _p$4 = "p";
    const _p$5 = "Choose a commit to review its changes.";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [_p$4, _p$5]);
    let _tmp$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$4 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$2, "replaceChildren", [_tmp$4]);
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
  }
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "offset", _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "next_offset"));
  const _tmp$2 = v_element.val;
  const _p$4 = "input";
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$2, [_p$4]);
  let v_filter;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    v_filter = _ok._0;
  } else {
    return _bind$3;
  }
  const _p$5 = "search";
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_filter, "type", _p$5);
  const _p$6 = "Find a commit";
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_filter, "placeholder", _p$6);
  const _p$7 = "aria-label";
  const _p$8 = "Find a loaded commit by message, author or revision";
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_filter, "setAttribute", [_p$7, _p$8]);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  const _tmp$3 = v_element.val;
  const _p$9 = "div";
  const _p$10 = "";
  const _p$11 = "review-workflow-commits";
  const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [_p$9, _p$10, _p$11]);
  let v_list;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    v_list = _ok._0;
  } else {
    return _bind$5;
  }
  const _p$12 = () => {
    const v_query = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_filter, "value"), "trim", []), "toLowerCase", []);
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "commits");
    const _p$13 = (v_c) => {
      const _p$14 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c, "subject"))} ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c, "author"))} ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c, "oid"))}`;
      return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_p$14, "toLowerCase", []), "includes", [v_query]);
    };
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "filter", [_p$13]);
    const _p$14 = (v_commit) => {
      const _tmp$7 = v_button.val;
      const _p$15 = "";
      const _p$16 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_show_commit.val, [v_state, v_commit]);
      const v_item = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [_p$15, _p$16]);
      const _tmp$8 = v_element.val;
      const _p$17 = "strong";
      const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$8, [_p$17, _M0FP36vectie14moondesk_2dweb6bridge3get(v_commit, "subject")]);
      const _tmp$10 = v_element.val;
      const _p$18 = "span";
      const _p$19 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_commit, "oid"), "slice", [0, 8]))} · ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_commit, "author"))} · ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_commit, "date"), "slice", [0, 10]))}`;
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_item, "append", [_tmp$9, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$10, [_p$18, _p$19])]);
      return v_item;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_list, "replaceChildren", _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "from", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "map", [_p$14])])]));
    const _p$15 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_list, "childElementCount"));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$15)) {
      const _tmp$7 = v_element.val;
      const _p$16 = "p";
      const _p$17 = "No matching commits in the loaded history.";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_list, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [_p$16, _p$17])]);
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  const v_render = _p$12;
  const _p$13 = "input";
  const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_filter, "addEventListener", [_p$13, v_render]);
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _ok._0;
  } else {
    return _bind$6;
  }
  const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_render, []);
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _ok._0;
  } else {
    return _bind$7;
  }
  const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "list"), "replaceChildren", [v_filter, v_list]);
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    _ok._0;
  } else {
    return _bind$8;
  }
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "has_more"))) {
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "list");
    const _tmp$5 = v_button.val;
    const _p$14 = "Load older commits";
    const _p$15 = () => {
      const _tmp$6 = v_run.val;
      const _p$16 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_load_history.val, [v_state, true]);
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [v_state, _p$16]);
    };
    const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$5, [_p$14, _p$15]);
    let _tmp$6;
    if (_bind$9.$tag === 1) {
      const _ok = _bind$9;
      _tmp$6 = _ok._0;
    } else {
      return _bind$9;
    }
    const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$4, "append", [_tmp$6]);
    if (_bind$10.$tag === 1) {
      const _ok = _bind$10;
      _ok._0;
    } else {
      return _bind$10;
    }
  }
  const _tmp$4 = v_message.val;
  const _p$14 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "commits"), "length"))} commits loaded`;
  const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$4, [v_state, _p$14]);
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    _ok._0;
  } else {
    return _bind$9;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS933(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$defer_try$47$455 = _state$2;
        const _defer = _$42$defer_try$47$455._1;
        const _err = _$42$defer_try$47$455._0;
        _defer();
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(_err);
      }
      default: {
        const _State_2 = _state$2;
        const _defer$2 = _State_2._2;
        const v_feedback = _State_2._1;
        const _cont_param = _State_2._0;
        let _defer_result;
        if (_cont_param.$tag === 1) {
          const _Ok = _cont_param;
          const _x = _Ok._0;
          if (_x.$tag === 1) {
            const _Some = _x;
            const _result = _Some._0;
            _defer$2();
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
          }
        } else {
          const _Err = _cont_param;
          const _failure = _Err._0;
          const _p$2 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_failure, "message"))} Your draft is preserved.`;
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_feedback, "textContent", _p$2);
        }
        _defer$2();
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS9238State__0(_defer_result);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS934(_state) {
  const _State_0 = _state;
  const v_feedback = _State_0._6;
  const v_reply = _State_0._5;
  const v_draft_key = _State_0._4;
  const v_conversation = _State_0._3;
  const v_storage_write = _State_0._2;
  const v_element = _State_0._1;
  const _tmp$2 = v_element.val;
  const _p$2 = "article";
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$2, [_p$2]);
  let v_article;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    v_article = _ok._0;
  } else {
    return _bind$3;
  }
  const _tmp$3 = v_element.val;
  const _p$3 = "strong";
  const _p$4 = "Your comment";
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [_p$3, _p$4]);
  let _tmp$4;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _tmp$4 = _ok._0;
  } else {
    return _bind$4;
  }
  const _tmp$5 = _tmp$4;
  const _tmp$6 = v_element.val;
  const _p$5 = "p";
  const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$6, [_p$5, _M0FP36vectie14moondesk_2dweb6bridge3get(v_reply, "value")]);
  let _tmp$7;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _tmp$7 = _ok._0;
  } else {
    return _bind$5;
  }
  const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_article, "append", [_tmp$5, _tmp$7]);
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _ok._0;
  } else {
    return _bind$6;
  }
  const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_conversation, "insertBefore", [v_article, v_reply]);
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _ok._0;
  } else {
    return _bind$7;
  }
  const _p$6 = "";
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_reply, "value", _p$6);
  const _tmp$8 = v_storage_write.val;
  const _p$7 = "";
  const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$8, [v_draft_key, _p$7]);
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    _ok._0;
  } else {
    return _bind$8;
  }
  const _p$8 = "Comment posted.";
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_feedback, "textContent", _p$8);
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS935(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$defer_try$47$481 = _state$2;
        const _defer = _$42$defer_try$47$481._1;
        const _err = _$42$defer_try$47$481._0;
        _defer();
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(_err);
      }
      default: {
        const _State_2 = _state$2;
        const _defer$2 = _State_2._2;
        const v_feedback = _State_2._1;
        const _cont_param = _State_2._0;
        let _defer_result;
        if (_cont_param.$tag === 1) {
          const _Ok = _cont_param;
          const _x = _Ok._0;
          if (_x.$tag === 1) {
            const _Some = _x;
            const _result = _Some._0;
            _defer$2();
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
          }
        } else {
          const _Err = _cont_param;
          const _failure = _Err._0;
          const _p$2 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_failure, "message"))} Your draft is preserved.`;
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_feedback, "textContent", _p$2);
        }
        _defer$2();
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS9708State__0(_defer_result);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS936(_state) {
  const _State_0 = _state;
  const v_feedback = _State_0._6;
  const v_reply = _State_0._5;
  const v_draft_key = _State_0._4;
  const v_card = _State_0._3;
  const v_storage_write = _State_0._2;
  const v_element = _State_0._1;
  const _tmp$2 = v_element.val;
  const _p$2 = "article";
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$2, [_p$2]);
  let v_posted;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    v_posted = _ok._0;
  } else {
    return _bind$3;
  }
  const _tmp$3 = v_element.val;
  const _p$3 = "strong";
  const _p$4 = "Your reply";
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [_p$3, _p$4]);
  let _tmp$4;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _tmp$4 = _ok._0;
  } else {
    return _bind$4;
  }
  const _tmp$5 = _tmp$4;
  const _tmp$6 = v_element.val;
  const _p$5 = "p";
  const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$6, [_p$5, _M0FP36vectie14moondesk_2dweb6bridge3get(v_reply, "value")]);
  let _tmp$7;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _tmp$7 = _ok._0;
  } else {
    return _bind$5;
  }
  const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_posted, "append", [_tmp$5, _tmp$7]);
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _ok._0;
  } else {
    return _bind$6;
  }
  const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_card, "insertBefore", [v_posted, v_reply]);
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _ok._0;
  } else {
    return _bind$7;
  }
  const _p$6 = "";
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_reply, "value", _p$6);
  const _tmp$8 = v_storage_write.val;
  const _p$7 = "";
  const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$8, [v_draft_key, _p$7]);
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    _ok._0;
  } else {
    return _bind$8;
  }
  const _p$8 = "Reply posted.";
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_feedback, "textContent", _p$8);
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS937(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$defer_try$47$495 = _state$2;
        const _defer = _$42$defer_try$47$495._1;
        const _err = _$42$defer_try$47$495._0;
        _defer();
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(_err);
      }
      default: {
        const _State_2 = _state$2;
        const _defer$2 = _State_2._2;
        const v_feedback = _State_2._1;
        const _cont_param = _State_2._0;
        let _defer_result;
        if (_cont_param.$tag === 1) {
          const _Ok = _cont_param;
          const _x = _Ok._0;
          if (_x.$tag === 1) {
            const _Some = _x;
            const _result = _Some._0;
            _defer$2();
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
          }
        } else {
          const _Err = _cont_param;
          const _failure = _Err._0;
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_feedback, "textContent", _M0FP36vectie14moondesk_2dweb6bridge3get(_failure, "message"));
        }
        _defer$2();
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS10178State__0(_defer_result);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS938(_state) {
  const _State_0 = _state;
  const v_feedback = _State_0._4;
  const v_status = _State_0._3;
  const v_resolve = _State_0._2;
  const v_thread = _State_0._1;
  const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_thread, "isResolved"));
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_thread, "isResolved", _p$2);
  let _tmp$2;
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_thread, "isResolved"))) {
    const _p$3 = "Resolved";
    _tmp$2 = _p$3;
  } else {
    const _p$3 = "Open";
    _tmp$2 = _p$3;
  }
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_status, "textContent", _tmp$2);
  const _tmp$3 = v_resolve.val;
  let _tmp$4;
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_thread, "isResolved"))) {
    const _p$3 = "Reopen discussion";
    _tmp$4 = _p$3;
  } else {
    const _p$3 = "Resolve discussion";
    _tmp$4 = _p$3;
  }
  _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "textContent", _tmp$4);
  let _tmp$5;
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_thread, "isResolved"))) {
    const _p$3 = "Discussion resolved on GitHub.";
    _tmp$5 = _p$3;
  } else {
    const _p$3 = "Discussion reopened on GitHub.";
    _tmp$5 = _p$3;
  }
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_feedback, "textContent", _tmp$5);
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS939(_state) {
  const _State_0 = _state;
  const v_more = _State_0._1;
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
    const _Err = _cont_param;
    const _failure = _Err._0;
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_more.val, "disabled", false);
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_failure);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$2));
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS940(_state) {
  const _State_0 = _state;
  const v_generation = _State_0._4;
  const v_more = _State_0._3;
  const v_state = _State_0._2;
  const v_render_threads = _State_0._1;
  const _cont_param = _State_0._0;
  const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_generation.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "generation"));
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$2)) {
    return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
  }
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_more.val, "remove", []);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_render_threads.val, [v_state, _cont_param, true]);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS941(_state) {
  const _State_0 = _state;
  const _cont_param = _State_0._0;
  if (_cont_param.$tag === 1) {
    const _Ok = _cont_param;
    const _x = _Ok._0;
    if (_x.$tag === 1) {
      const _Some = _x;
      const _result = _Some._0;
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS942(_state) {
  const _State_0 = _state;
  const v_generation = _State_0._4;
  const v_state = _State_0._3;
  const v_render_threads = _State_0._2;
  const v_message = _State_0._1;
  const _cont_param = _State_0._0;
  const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_generation.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "generation"));
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$2)) {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
  }
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_render_threads.val, [v_state, _cont_param, false]);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  const _tmp$2 = v_message.val;
  const _p$3 = "Discussions loaded";
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$2, [v_state, _p$3]);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS943(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_open = _State_0._5;
      const v_number = _State_0._4;
      const v_generation = _State_0._3;
      const v_state = _State_0._2;
      const v_button = _State_0._1;
      const _cont_param = _State_0._0;
      const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_generation.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "generation"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$2)) {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "pull_requests"), () => _M0FP36vectie14moondesk_2dweb6bridge4list([])));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$3 = 0;
      while (true) {
        const _ = _tmp$3;
        if (_ < _bind$4) {
          const item_31659 = _bind$5[_];
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "list");
          const _tmp$5 = v_button.val;
          const _p$3 = `#${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_31659, "number"))} ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_31659, "title"))}`;
          const _p$4 = () => {
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_number, "value", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [_M0FP36vectie14moondesk_2dweb6bridge3get(item_31659, "number")]));
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_open, "click", []);
            return _M0FP36vectie14moondesk_2dweb6bridge7missing;
          };
          const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$5, [_p$3, _p$4]);
          let _tmp$6;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$6 = _ok._0;
          } else {
            return _bind$6;
          }
          const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$4, "append", [_tmp$6]);
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _ok._0;
          } else {
            return _bind$7;
          }
          _tmp$3 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._7;
      const _cont = _State_1._6;
      const v_open = _State_1._5;
      const v_number = _State_1._4;
      const v_generation = _State_1._3;
      const v_state = _State_1._2;
      const v_button = _State_1._1;
      const _cont_param = _State_1._0;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "json", []);
      let _tmp$3;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$3, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$5 = _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS943(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS11178State__0(_cont_param$2, v_button, v_state, v_generation, v_number, v_open));
          let _bind$6;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _bind$6 = _ok._0;
          } else {
            const _err$2 = _bind$5;
            _err = _err$2._0;
            break _L;
          }
          if (_bind$6 === undefined) {
            return;
          } else {
            const _Some = _bind$6;
            const _payload = _Some;
            _cont(_payload);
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
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS11178State__0(_payload, v_button, v_state, v_generation, v_number, v_open);
        continue;
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initialize(bindings) {
  const v_review_diff_sections = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_review_finding_prompt = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_review_diff_pairs = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_review_json_changes = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_review_changed_tokens = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_review_agent_prompt = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_states = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_element = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_button = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_storage_read = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_storage_write = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_add_finding = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_request = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_message = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_run = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_show_commit = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_load_repository = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_show_agent_review = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_show_findings = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_load_history = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_render_threads = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_load_discussions = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_enhance_review_workflow = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_install_review_workflow = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _p$2 = (v_body) => {
    const v_files = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const v_file = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_hunk = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    let v_old_line = 0;
    let v_new_line = 0;
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [_M0FP36vectie14moondesk_2dweb6bridge11alternative(v_body, () => {
      const _p$3 = "";
      return _p$3;
    })]);
    const _p$3 = "\n";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "split", [_p$3]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$4) {
        const item_316 = _bind$5[_];
        const _p$4 = "diff --git ";
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(item_316, "startsWith", [_p$4]))) {
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$5 = " b\\/(.+)$";
          const _p$6 = "";
          const _tmp$5 = { _0: "title", _1: _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(item_316, "match", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$5, _p$6])]), _M0FP36vectie14moondesk_2dweb6bridge4text(1)), () => _M0FP36vectie14moondesk_2dweb6bridge4call(item_316, "slice", [11])) };
          const _p$7 = "";
          v_file.val = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, { _0: "previousPath", _1: _p$7 }, { _0: "hunks", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([]) }, { _0: "metadata", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([]) }], 4));
          v_file.val;
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_files, "push", [v_file.val]);
          v_hunk.val = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
          v_hunk.val;
        } else {
          const _p$5 = "+++ b/";
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(item_316, "startsWith", [_p$5]), () => v_file.val))) {
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_file.val, "title", _M0FP36vectie14moondesk_2dweb6bridge4call(item_316, "slice", [6]));
          } else {
            const _p$6 = "--- a/";
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(item_316, "startsWith", [_p$6]), () => v_file.val))) {
              _M0FP36vectie14moondesk_2dweb6bridge3put(v_file.val, "previousPath", _M0FP36vectie14moondesk_2dweb6bridge4call(item_316, "slice", [6]));
            } else {
              const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
              const _p$7 = "^@@ -(\\d+)(?:,\\d+)? \\+(\\d+)(?:,\\d+)? @@";
              const _p$8 = "";
              const v_match = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$7, _p$8]), "exec", [item_316]);
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_match, () => v_file.val))) {
                v_old_line = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_match, _M0FP36vectie14moondesk_2dweb6bridge4text(1))]);
                v_old_line;
                v_new_line = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_match, _M0FP36vectie14moondesk_2dweb6bridge4text(2))]);
                v_new_line;
                v_hunk.val = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "title", _1: item_316 }, { _0: "rows", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([]) }], 2));
                v_hunk.val;
                _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_file.val, "hunks"), "push", [v_hunk.val]);
              } else {
                if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_hunk.val, () => {
                  const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
                  const _p$9 = "^[ +\\-]";
                  const _p$10 = "";
                  return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$9, _p$10]), "test", [item_316]);
                }))) {
                  let v_kind;
                  const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(item_316, _M0FP36vectie14moondesk_2dweb6bridge4text(0));
                  const _p$9 = "+";
                  const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$5, _p$9);
                  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$10)) {
                    const _p$11 = "added";
                    v_kind = _p$11;
                  } else {
                    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(item_316, _M0FP36vectie14moondesk_2dweb6bridge4text(0));
                    const _p$11 = "-";
                    const _p$12 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$6, _p$11);
                    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$12)) {
                      const _p$13 = "removed";
                      v_kind = _p$13;
                    } else {
                      const _p$13 = "context";
                      v_kind = _p$13;
                    }
                  }
                  const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_hunk.val, "rows");
                  const _tmp$7 = { _0: "kind", _1: v_kind };
                  const _tmp$8 = { _0: "text", _1: _M0FP36vectie14moondesk_2dweb6bridge4call(item_316, "slice", [1]) };
                  let _tmp$9;
                  const _p$11 = "added";
                  const _p$12 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_kind, _p$11);
                  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$12)) {
                    const _p$13 = "";
                    _tmp$9 = _p$13;
                  } else {
                    const prior = v_old_line;
                    v_old_line = _M0FP36vectie14moondesk_2dweb6bridge3add(v_old_line, 1);
                    v_old_line;
                    _tmp$9 = prior;
                  }
                  const _tmp$10 = { _0: "old", _1: _tmp$9 };
                  let _tmp$11;
                  const _p$13 = "removed";
                  const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_kind, _p$13);
                  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$14)) {
                    const _p$15 = "";
                    _tmp$11 = _p$15;
                  } else {
                    const prior = v_new_line;
                    v_new_line = _M0FP36vectie14moondesk_2dweb6bridge3add(v_new_line, 1);
                    v_new_line;
                    _tmp$11 = prior;
                  }
                  _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "push", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, _tmp$8, _tmp$10, { _0: "next", _1: _tmp$11 }], 4))]);
                } else {
                  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_file.val, () => {
                    const _p$9 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_hunk.val);
                    return _p$9;
                  }), () => {
                    const _p$9 = "---";
                    const _p$10 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(item_316, "startsWith", [_p$9]));
                    return _p$10;
                  }))) {
                    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_file.val, "metadata"), "push", [item_316]);
                  }
                }
              }
            }
          }
        }
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return v_files;
  };
  v_review_diff_sections.val = _p$2;
  const _p$3 = (arg_0) => {
    const v_path = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(_M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "path"), () => {
      const _p$4 = "";
      return _p$4;
    });
    const v_line = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(_M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "line"), () => {
      const _p$4 = "";
      return _p$4;
    });
    const v_body = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(_M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "body"), () => {
      const _p$4 = "";
      return _p$4;
    });
    const v_url = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(_M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "url"), () => {
      const _p$4 = "";
      return _p$4;
    });
    const v_revision = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(_M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "revision"), () => {
      const _p$4 = "";
      return _p$4;
    });
    let _tmp$2;
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_path)) {
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge4text(v_path);
      let _tmp$4;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_line)) {
        const _p$4 = `:${_M0FP36vectie14moondesk_2dweb6bridge4text(v_line)}`;
        _tmp$4 = _p$4;
      } else {
        const _p$4 = "";
        _tmp$4 = _p$4;
      }
      const _p$4 = ` in ${_tmp$3}${_M0FP36vectie14moondesk_2dweb6bridge4text(_tmp$4)}`;
      _tmp$2 = _p$4;
    } else {
      const _p$4 = "";
      _tmp$2 = _p$4;
    }
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge4text(_tmp$2);
    let _tmp$4;
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_revision)) {
      const _p$4 = ` (reviewed revision ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_revision)})`;
      _tmp$4 = _p$4;
    } else {
      const _p$4 = "";
      _tmp$4 = _p$4;
    }
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge4text(_tmp$4);
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge4text(v_body);
    let _tmp$7;
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_url)) {
      const _p$4 = `\n\nDiscussion: ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_url)}`;
      _tmp$7 = _p$4;
    } else {
      const _p$4 = "";
      _tmp$7 = _p$4;
    }
    const _p$4 = `Address this review finding${_tmp$3}${_tmp$5}:\n\n${_tmp$6}${_M0FP36vectie14moondesk_2dweb6bridge4text(_tmp$7)}\n\nInspect the current code, make the appropriate change, and explain how it addresses the finding.`;
    return _p$4;
  };
  v_review_finding_prompt.val = _p$3;
  const _p$4 = (v_rows) => {
    const v_pairs = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const v_index = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    while (true) {
      const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_index.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v_rows, "length"), "<");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$5)) {
        const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_rows, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val)), "kind");
        const _p$6 = "context";
        const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$6);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$7)) {
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_pairs, "push", [_M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(v_rows, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val)), _M0FP36vectie14moondesk_2dweb6bridge3get(v_rows, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val))])]);
          v_index.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, 1);
          v_index.val;
          continue;
        }
        const v_removed = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
        const v_added = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
        while (true) {
          const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_index.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v_rows, "length"), "<");
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$8, () => {
            const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_rows, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val)), "kind");
            const _p$9 = "context";
            const _p$10 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$9);
            return _p$10;
          }))) {
            const prior = v_index.val;
            v_index.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, 1);
            v_index.val;
            const v_row = _M0FP36vectie14moondesk_2dweb6bridge3get(v_rows, _M0FP36vectie14moondesk_2dweb6bridge4text(prior));
            let _tmp$3;
            const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "kind");
            const _p$9 = "removed";
            const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$4, _p$9);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$10)) {
              _tmp$3 = v_removed;
            } else {
              _tmp$3 = v_added;
            }
            _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "push", [v_row]);
            continue;
          } else {
            break;
          }
        }
        let v_pair = 0;
        while (true) {
          const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_pair, _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Math"), "max", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_removed, "length"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_added, "length")]), "<");
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$8)) {
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_pairs, "push", [_M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_removed, _M0FP36vectie14moondesk_2dweb6bridge4text(v_pair)), () => _M0FP36vectie14moondesk_2dweb6bridge11null__value), _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_added, _M0FP36vectie14moondesk_2dweb6bridge4text(v_pair)), () => _M0FP36vectie14moondesk_2dweb6bridge11null__value)])]);
            v_pair = _M0FP36vectie14moondesk_2dweb6bridge3add(v_pair, 1);
            v_pair;
            continue;
          } else {
            break;
          }
        }
        continue;
      } else {
        break;
      }
    }
    return v_pairs;
  };
  v_review_diff_pairs.val = _p$4;
  const _p$5 = (v_before, v_after) => {
    const v_walk = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_changes = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const _p$6 = (v_left, v_right, v_path) => {
      const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_left]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_right]));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$7)) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_left, () => v_right), () => {
        const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge4kind(v_left);
        const _p$9 = "object";
        const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_p$8, _p$9);
        return _p$10;
      }), () => {
        const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge4kind(v_right);
        const _p$9 = "object";
        const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_p$8, _p$9);
        return _p$10;
      }), () => {
        const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "isArray", [v_left]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "isArray", [v_right]));
        return _p$8;
      }))) {
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Set"), [_M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [v_left])]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [v_right])])]))])])])), "sort", []));
        const _bind$4 = _bind$3.len;
        const _bind$5 = _bind$3.buf;
        let _tmp$2 = 0;
        while (true) {
          const _ = _tmp$2;
          if (_ < _bind$4) {
            const item_2633 = _bind$5[_];
            const _tmp$3 = v_walk.val;
            const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_left, _M0FP36vectie14moondesk_2dweb6bridge4text(item_2633));
            const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_right, _M0FP36vectie14moondesk_2dweb6bridge4text(item_2633));
            const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge4text(v_path);
            const _p$8 = "~";
            const _p$9 = "~0";
            const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge4call(item_2633, "replaceAll", [_p$8, _p$9]);
            const _p$10 = "/";
            const _p$11 = "~1";
            const _p$12 = `${_tmp$6}/${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "replaceAll", [_p$10, _p$11]))}`;
            _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_tmp$4, _tmp$5, _p$12]);
            _tmp$2 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      } else {
        const _tmp$2 = { _0: "path", _1: _M0FP36vectie14moondesk_2dweb6bridge11alternative(v_path, () => {
          const _p$8 = "/";
          return _p$8;
        }) };
        let _tmp$3;
        const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_left, _M0FP36vectie14moondesk_2dweb6bridge7missing);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$8)) {
          const _p$9 = "added";
          _tmp$3 = _p$9;
        } else {
          const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_right, _M0FP36vectie14moondesk_2dweb6bridge7missing);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$9)) {
            const _p$10 = "removed";
            _tmp$3 = _p$10;
          } else {
            const _p$10 = "changed";
            _tmp$3 = _p$10;
          }
        }
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_changes, "push", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, { _0: "kind", _1: _tmp$3 }, { _0: "before", _1: v_left }, { _0: "after", _1: v_right }], 4))]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    v_walk.val = _p$6;
    const _tmp$2 = v_walk.val;
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_before, "trim", [])) ? _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [v_before]) : _M0FP36vectie14moondesk_2dweb6bridge7missing;
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_after, "trim", [])) ? _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [v_after]) : _M0FP36vectie14moondesk_2dweb6bridge7missing;
    const _p$7 = "";
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_tmp$3, _tmp$4, _p$7]);
    return v_changes;
  };
  v_review_json_changes.val = _p$5;
  const _p$6 = (v_before, v_after) => {
    const _p$7 = (v_text) => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
      const _p$8 = "\\s+|[\\p{L}\\p{N}_]+|[^\\s\\p{L}\\p{N}_]";
      const _p$9 = "gu";
      return _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "match", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$8, _p$9])]), () => _M0FP36vectie14moondesk_2dweb6bridge4list([]));
    };
    const v_tokens = _p$7;
    const v_left = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_tokens, [v_before]);
    const v_right = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_tokens, [v_after]);
    const v_prefix = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const v_suffix = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    while (true) {
      const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_prefix.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v_left, "length"), "<");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$8, () => {
        const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_prefix.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v_right, "length"), "<");
        return _p$9;
      }), () => {
        const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_left, _M0FP36vectie14moondesk_2dweb6bridge4text(v_prefix.val)), _M0FP36vectie14moondesk_2dweb6bridge3get(v_right, _M0FP36vectie14moondesk_2dweb6bridge4text(v_prefix.val)));
        return _p$9;
      }))) {
        v_prefix.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_prefix.val, 1);
        v_prefix.val;
        continue;
      } else {
        break;
      }
    }
    while (true) {
      const _tmp$2 = v_suffix.val;
      const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_left, "length")) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_prefix.val);
      const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_tmp$2, _p$8, "<");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$9, () => {
        const _tmp$3 = v_suffix.val;
        const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_right, "length")) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_prefix.val);
        const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_tmp$3, _p$10, "<");
        return _p$11;
      }), () => {
        const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_left, "length")) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_suffix.val);
        const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge6number(_p$10) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_left, _M0FP36vectie14moondesk_2dweb6bridge4text(_p$11));
        const _p$12 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_right, "length")) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_suffix.val);
        const _p$13 = _M0FP36vectie14moondesk_2dweb6bridge6number(_p$12) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
        const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _M0FP36vectie14moondesk_2dweb6bridge3get(v_right, _M0FP36vectie14moondesk_2dweb6bridge4text(_p$13)));
        return _p$14;
      }))) {
        v_suffix.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_suffix.val, 1);
        v_suffix.val;
        continue;
      } else {
        break;
      }
    }
    const _p$8 = (v_values) => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_values, "slice", [0, v_prefix.val]);
      const _p$9 = "";
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "join", [_p$9]);
      const _tmp$4 = v_prefix.val;
      const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_values, "length")) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_suffix.val);
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_values, "slice", [_tmp$4, _p$10]);
      const _p$11 = "";
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "join", [_p$11]);
      let _tmp$7;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_suffix.val)) {
        const _p$12 = -_M0FP36vectie14moondesk_2dweb6bridge6number(v_suffix.val);
        const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_values, "slice", [_p$12]);
        const _p$13 = "";
        _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "join", [_p$13]);
      } else {
        const _p$12 = "";
        _tmp$7 = _p$12;
      }
      return _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$3, _tmp$6, _tmp$7]);
    };
    const v_parts = _p$8;
    return _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_parts, [v_left]), _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_parts, [v_right])]);
  };
  v_review_changed_tokens.val = _p$6;
  const _p$7 = (v_target, arg_1) => {
    const v_value = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => {
      const _p$8 = "";
      return _p$8;
    });
    let v_scope;
    const _p$8 = "working";
    const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_target, _p$8);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$9)) {
      const _p$10 = "the staged and unstaged working-tree changes";
      v_scope = _p$10;
    } else {
      const _p$10 = "branch";
      const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_target, _p$10);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$11)) {
        const _p$12 = `the changes on the current branch compared with ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_value)}`;
        v_scope = _p$12;
      } else {
        const _p$12 = "commit";
        const _p$13 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_target, _p$12);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$13)) {
          const _p$14 = `commit ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_value)}`;
          v_scope = _p$14;
        } else {
          v_scope = v_value;
        }
      }
    }
    const _p$10 = `Review ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_scope)}. Inspect the relevant code and surrounding behavior. Report actionable findings with severity, file and line, why each matters, and a concrete suggested fix. Do not modify files during this review. Distinguish verified issues from questions, and summarize any important behavior you could not verify.`;
    return _p$10;
  };
  v_review_agent_prompt.val = _p$7;
  const _p$8 = (v_text, v_action) => {
    const _tmp$2 = v_element.val;
    const _p$9 = "button";
    const v_node = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$9, v_text]);
    const _p$10 = "button";
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_node, "type", _p$10);
    const _p$11 = "click";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_node, "addEventListener", [_p$11, v_action]);
    return v_node;
  };
  v_button.val = _p$8;
  const _p$9 = (v_key) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), "getItem", [v_key]), () => {
      const _p$10 = "";
      return _p$10;
    })));
    if (_bind$3.$tag === 1) {
      const _Ok = _bind$3;
      const _x = _Ok._0;
      if (_x.$tag === 1) {
        const _Some = _x;
        const _result = _Some._0;
        return _result;
      }
    } else {
      const _p$10 = "";
      return _p$10;
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_storage_read.val = _p$9;
  const _p$10 = (v_key, v_value) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
      _M0FP36vectie14moondesk_2dweb6bridge5truth(v_value) ? _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), "setItem", [v_key, v_value]) : _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("localStorage"), "removeItem", [v_key]);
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
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_storage_write.val = _p$10;
  const _p$11 = (v_prompt, v_status, arg_2) => {
    const v_source = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_2, () => _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
    const v_workspace_id = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    v_workspace_id.val = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_source, "workspaceId"), () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$12 = "[data-testid=\"mooncode-center\"]";
      return _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$12]), "dataset"), "workspaceId");
    }), () => {
      const _p$12 = "";
      return _p$12;
    });
    const v_findings = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "readReviewFindings"), []);
    const _p$12 = (v_item) => {
      const _p$13 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "workspaceId"), v_workspace_id.val);
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$13, () => {
        const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "prompt"), v_prompt);
        return _p$14;
      }), () => {
        const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "status");
        const _p$14 = "verified";
        const _p$15 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$14);
        return _p$15;
      });
    };
    let v_finding = _M0FP36vectie14moondesk_2dweb6bridge4call(v_findings, "find", [_p$12]);
    const _p$13 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_finding);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$13)) {
      const _tmp$2 = { _0: "id", _1: _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), "crypto"), "randomUUID", []) };
      const _tmp$3 = { _0: "workspaceId", _1: v_workspace_id.val };
      const _tmp$4 = { _0: "path", _1: _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_source, "path"), () => {
        const _p$14 = "";
        return _p$14;
      }) };
      const _tmp$5 = { _0: "revision", _1: _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_source, "revision"), () => {
        const _p$14 = "";
        return _p$14;
      }) };
      const _tmp$6 = { _0: "prompt", _1: v_prompt };
      const _p$14 = "draft";
      v_finding = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$6, { _0: "status", _1: _p$14 }, { _0: "createdAt", _1: _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Date"), []), "toISOString", []) }], 7));
      v_finding;
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_findings, "push", [v_finding]);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "saveReviewFindings"), [v_findings]);
    }
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("globalThis");
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("CustomEvent");
    const _p$14 = "moondesk:add-context";
    const _p$15 = "review";
    const _tmp$4 = { _0: "kind", _1: _p$15 };
    const _p$16 = "Review finding";
    const _tmp$5 = { _0: "label", _1: _p$16 };
    const _p$17 = `[Review finding ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_finding, "id"))}]\n${_M0FP36vectie14moondesk_2dweb6bridge4text(v_prompt)}`;
    const _tmp$6 = { _0: "text", _1: _p$17 };
    const _tmp$7 = { _0: "path", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_finding, "path") };
    const _tmp$8 = { _0: "workspaceId", _1: v_workspace_id.val };
    const _p$18 = "change";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$3, [_p$14, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "detail", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, { _0: "action", _1: _p$18 }], 6)) }], 1))])]);
    const _p$19 = "Finding added to your chat context. Send it when ready.";
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_status, "textContent", _p$19);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_add_finding.val = _p$11;
  const _p$12 = (v_state, arg_1, v_payload) => {
    const v_query = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
    return _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("fetch");
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "endpoint"));
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_M0FP36vectie14moondesk_2dweb6bridge6global("URLSearchParams"), [v_query]);
      let _tmp$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$4 = _ok._0;
      } else {
        return _bind$3;
      }
      const _p$13 = `${_tmp$3}?${_M0FP36vectie14moondesk_2dweb6bridge4text(_tmp$4)}`;
      let _tmp$5;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_payload)) {
        const _p$14 = "POST";
        const _tmp$6 = { _0: "method", _1: _p$14 };
        const _p$15 = "application/json";
        const _tmp$7 = { _0: "headers", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "Content-Type", _1: _p$15 }], 1)) };
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_payload]);
        let _tmp$8;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$8 = _ok._0;
        } else {
          return _bind$4;
        }
        _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$6, _tmp$7, { _0: "body", _1: _tmp$8 }], 3));
      } else {
        _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$2, [_p$13, _tmp$5]);
      let _tmp$6;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$6 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$6, (_cont_param) => {
        let _err;
        _L: {
          const _bind$6 = _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS919(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS5458State__1(_cont_param, _cont, _err_cont));
          let _tmp$7;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$7 = _ok._0;
          } else {
            const _err$2 = _bind$6;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$8 = _tmp$7;
          if (_tmp$8.$tag === 1) {
            const _Some = _tmp$8;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$7;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$7 = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$8 = _tmp$7;
      if (_tmp$8.$tag === 1) {
        const _Some = _tmp$8;
        const _payload = _Some._0;
        return _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS919(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS5458State__1(_payload, _cont, _err_cont));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
  };
  v_request.val = _p$12;
  const _p$13 = (v_state, v_text) => {
    _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "status"), "textContent", v_text);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_message.val = _p$13;
  const _p$14 = (v_state, v_action) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_action, []);
      let _tmp$2;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$2 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$2, (_cont_param) => {
        let _err;
        _L: {
          const _bind$6 = _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS921(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS5758State__0(_cont_param));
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
            return;
          } else {
            const _Some = _bind$7;
            const _payload = _Some;
            _cont$2(_payload);
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$3;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$3 = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$4 = _tmp$3;
      if (_tmp$4.$tag === 1) {
        const _Some = _tmp$4;
        const _payload = _Some._0;
        return _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS921(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS5758State__0(_payload));
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS920(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS5718State__0(_cont_param, v_message, v_state));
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
      return _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS920(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS5718State__0(_payload, v_message, v_state));
    }
  });
  v_run.val = _p$14;
  const _p$15 = (v_state, v_commit) => {
    const _tmp$2 = v_run.val;
    const _p$16 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
      const v_generation = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const v_mode = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const v_tokens = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const v_count = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const v_view = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const v_anchors = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const v_selected = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const v_navigate = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const _p$17 = (v_delta) => {
        const _p$18 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_anchors.val, "length"));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$18)) {
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        }
        const _p$19 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3add(v_selected.val, v_delta), _M0FP36vectie14moondesk_2dweb6bridge3get(v_anchors.val, "length"))), _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_anchors.val, "length")));
        v_selected.val = _p$19;
        v_selected.val;
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_anchors.val, _M0FP36vectie14moondesk_2dweb6bridge4text(v_selected.val)), "focus", []);
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_anchors.val, _M0FP36vectie14moondesk_2dweb6bridge4text(v_selected.val));
        const _p$20 = "nearest";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "scrollIntoView", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "block", _1: _p$20 }], 1))]);
        const _tmp$4 = v_count.val;
        const _p$21 = `Change ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3add(v_selected.val, 1))} of ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_anchors.val, "length"))}`;
        _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$4, "textContent", _p$21);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      v_navigate.val = _p$17;
      v_generation.val = _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "generation", _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "generation"), 1));
      const _tmp$3 = v_message.val;
      const _p$18 = "Loading commit changes…";
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [v_state, _p$18]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$4 = v_request.val;
      let _tmp$5;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_commit, "finding"))) {
        const _p$19 = "finding-diff";
        _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "action", _1: _p$19 }, { _0: "base", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_commit, "oid") }, { _0: "path", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_commit, "finding"), "path") }], 3));
      } else {
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_commit, "base"))) {
          const _p$19 = "compare";
          _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "action", _1: _p$19 }, { _0: "base", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_commit, "base") }], 2));
        } else {
          const _p$19 = "commit";
          _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "action", _1: _p$19 }, { _0: "oid", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_commit, "oid") }], 2));
        }
      }
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$4, [v_state, _tmp$5]);
      let _tmp$6;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$6 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$6, (_cont_param) => {
        let _err;
        _L: {
          const _bind$6 = _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS923(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS6018State__0(_cont_param, v_review_diff_sections, v_review_finding_prompt, v_review_diff_pairs, v_review_json_changes, v_review_changed_tokens, v_element, v_button, v_storage_read, v_storage_write, v_add_finding, v_request, v_message, v_run, v_state, v_commit, v_generation, v_mode, v_tokens, v_count, v_view, v_anchors, v_selected, v_navigate));
          let _tmp$7;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$7 = _ok._0;
          } else {
            const _err$2 = _bind$6;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$8 = _tmp$7;
          if (_tmp$8.$tag === 1) {
            const _Some = _tmp$8;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$7;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$7 = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$8 = _tmp$7;
      if (_tmp$8.$tag === 1) {
        const _Some = _tmp$8;
        const _payload = _Some._0;
        return _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS923(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS6018State__0(_payload, v_review_diff_sections, v_review_finding_prompt, v_review_diff_pairs, v_review_json_changes, v_review_changed_tokens, v_element, v_button, v_storage_read, v_storage_write, v_add_finding, v_request, v_message, v_run, v_state, v_commit, v_generation, v_mode, v_tokens, v_count, v_view, v_anchors, v_selected, v_navigate));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [v_state, _p$16]);
  };
  v_show_commit.val = _p$15;
  const _p$16 = (v_state) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_generation = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_branch = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_worktree = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_save = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    v_generation.val = _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "generation", _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "generation"), 1));
    const _tmp$2 = v_message.val;
    const _p$17 = "Loading branches and worktrees…";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$2, [v_state, _p$17]);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = v_request.val;
    const _p$18 = "workspace";
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [v_state, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "action", _1: _p$18 }], 1))]);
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
        const _bind$6 = _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS929(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS6578State__0(_cont_param, v_element, v_button, v_storage_read, v_storage_write, v_request, v_message, v_run, v_show_commit, v_load_repository, v_state, v_generation, v_branch, v_worktree, v_save));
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
      return _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS929(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS6578State__0(_payload, v_element, v_button, v_storage_read, v_storage_write, v_request, v_message, v_run, v_show_commit, v_load_repository, v_state, v_generation, v_branch, v_worktree, v_save));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_load_repository.val = _p$16;
  const _p$17 = (v_state) => {
    const v_value = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "generation", _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "generation"), 1));
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "list"), "replaceChildren", []);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "detail");
    const _tmp$3 = v_element.val;
    const _p$18 = "h4";
    const _p$19 = "Ask an agent to review";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "replaceChildren", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_p$18, _p$19])]);
    const _tmp$4 = v_element.val;
    const _p$20 = "select";
    const v_target = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [_p$20]);
    const _p$21 = "aria-label";
    const _p$22 = "Review scope";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_target, "setAttribute", [_p$21, _p$22]);
    const _p$23 = "working";
    const _p$24 = "Working changes";
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$23, _p$24]);
    const _p$25 = "branch";
    const _p$26 = "Current branch against a base";
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$25, _p$26]);
    const _p$27 = "commit";
    const _p$28 = "A commit";
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$27, _p$28]);
    const _p$29 = "custom";
    const _p$30 = "Custom scope";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$5, _tmp$6, _tmp$7, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$29, _p$30])]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$8 = 0;
    while (true) {
      const _ = _tmp$8;
      if (_ < _bind$4) {
        const item_18203 = _bind$5[_];
        const v_value$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(item_18203, "0");
        const v_label = _M0FP36vectie14moondesk_2dweb6bridge3get(item_18203, "1");
        const _tmp$9 = v_element.val;
        const _p$31 = "option";
        const v_option = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [_p$31, v_label]);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_option, "value", v_value$2);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_target, "append", [v_option]);
        _tmp$8 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$9 = v_element.val;
    const _p$31 = "textarea";
    v_value.val = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [_p$31]);
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_value.val, "rows", 3);
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_value.val, "disabled", true);
    const _tmp$10 = v_value.val;
    const _p$32 = "aria-label";
    const _p$33 = "Base branch, commit or review instructions";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "setAttribute", [_p$32, _p$33]);
    const _p$34 = "change";
    const _p$35 = () => {
      const _tmp$11 = v_value.val;
      const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_target, "value");
      const _p$36 = "working";
      const _p$37 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$12, _p$36);
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$11, "disabled", _p$37);
      const _tmp$13 = v_value.val;
      let _tmp$14;
      const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_target, "value");
      const _p$38 = "branch";
      const _p$39 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$15, _p$38);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$39)) {
        const _p$40 = "Base branch, for example main";
        _tmp$14 = _p$40;
      } else {
        const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_target, "value");
        const _p$40 = "commit";
        const _p$41 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$16, _p$40);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$41)) {
          const _p$42 = "Commit revision";
          _tmp$14 = _p$42;
        } else {
          const _p$42 = "Describe files, behavior or questions to review";
          _tmp$14 = _p$42;
        }
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$13, "placeholder", _tmp$14);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_target, "addEventListener", [_p$34, _p$35]);
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "detail");
    const _tmp$12 = v_value.val;
    const _tmp$13 = v_button.val;
    const _p$36 = "Prepare review in chat";
    const _p$37 = () => {
      const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_target, "value");
      const _p$38 = "working";
      const _p$39 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$14, _p$38);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$39, () => {
        const _p$40 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_value.val, "value"), "trim", []));
        return _p$40;
      }))) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_value.val, "focus", []);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge6global("globalThis");
      const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge6global("CustomEvent");
      const _p$40 = "moondesk:add-context";
      const _p$41 = "review";
      const _tmp$17 = { _0: "kind", _1: _p$41 };
      const _p$42 = "Agent code review";
      const _tmp$18 = { _0: "label", _1: _p$42 };
      const _tmp$19 = { _0: "text", _1: _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_review_agent_prompt.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_target, "value"), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_value.val, "value"), "trim", [])]) };
      const _p$43 = "ask";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$15, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$16, [_p$40, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "detail", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$17, _tmp$18, _tmp$19, { _0: "action", _1: _p$43 }], 4)) }], 1))])]);
      const _tmp$20 = v_message.val;
      const _p$44 = "Review scope added to the chat. Send it to start the agent review.";
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$20, [v_state, _p$44]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "append", [v_target, _tmp$12, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$13, [_p$36, _p$37])]);
    const _tmp$14 = v_message.val;
    const _p$38 = "Choose what to review. Findings will appear in your coding conversation.";
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$14, [v_state, _p$38]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_show_agent_review.val = _p$17;
  const _p$18 = (v_state) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_generation = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    v_generation.val = _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "generation", _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "generation"), 1));
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "list");
    const _tmp$3 = v_button.val;
    const _p$19 = "Refresh task status";
    const _p$20 = () => {
      const _tmp$4 = v_run.val;
      const _p$21 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_show_findings.val, [v_state]);
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [v_state, _p$21]);
    };
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [_p$19, _p$20]);
    let _tmp$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$4 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$2, "replaceChildren", [_tmp$4]);
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "detail");
    const _tmp$6 = v_element.val;
    const _p$21 = "h4";
    const _p$22 = "Findings and follow-up work";
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$6, [_p$21, _p$22]);
    let _tmp$7;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$7 = _ok._0;
    } else {
      return _bind$5;
    }
    const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "replaceChildren", [_tmp$7]);
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _ok._0;
    } else {
      return _bind$6;
    }
    const _tmp$8 = v_message.val;
    const _p$23 = "Reading linked coding tasks…";
    const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$8, [v_state, _p$23]);
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      _ok._0;
    } else {
      return _bind$7;
    }
    const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "readReviewFindings"), []);
    let _tmp$9;
    if (_bind$8.$tag === 1) {
      const _ok = _bind$8;
      _tmp$9 = _ok._0;
    } else {
      return _bind$8;
    }
    const _tmp$10 = _tmp$9;
    const _p$24 = (v_item) => {
      const _p$25 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "workspaceId"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "workspace"));
      return _p$25;
    };
    const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$10, "filter", [_p$24]);
    let _tmp$11;
    if (_bind$9.$tag === 1) {
      const _ok = _bind$9;
      _tmp$11 = _ok._0;
    } else {
      return _bind$9;
    }
    const v_findings = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_tmp$11);
    const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Map"), []);
    let v_conversations;
    if (_bind$10.$tag === 1) {
      const _ok = _bind$10;
      v_conversations = _ok._0;
    } else {
      return _bind$10;
    }
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge6global("Set");
    const _tmp$13 = v_findings.val;
    const _p$25 = (v_item) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "sessionId");
    const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$13, "map", [_p$25]);
    let _tmp$14;
    if (_bind$11.$tag === 1) {
      const _ok = _bind$11;
      _tmp$14 = _ok._0;
    } else {
      return _bind$11;
    }
    const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$14, "filter", [_M0FP36vectie14moondesk_2dweb6bridge6global("Boolean")]);
    let _tmp$15;
    if (_bind$12.$tag === 1) {
      const _ok = _bind$12;
      _tmp$15 = _ok._0;
    } else {
      return _bind$12;
    }
    const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$12, [_tmp$15]);
    let _tmp$16;
    if (_bind$13.$tag === 1) {
      const _ok = _bind$13;
      _tmp$16 = _ok._0;
    } else {
      return _bind$13;
    }
    const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_tmp$16);
    const _bind$15 = _bind$14.len;
    const _bind$16 = _bind$14.buf;
    return _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS931(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS8109_2afor__1(0, bindings, v_element, v_button, v_message, v_run, v_show_commit, v_show_findings, v_state, v_generation, v_findings, v_conversations, _bind$15, _bind$16, _cont, _err_cont));
  });
  v_show_findings.val = _p$18;
  const _p$19 = (v_state, arg_1) => {
    const v_append = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => false);
    return _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
      const v_generation = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const _tmp$2 = v_message.val;
      const _p$20 = "Loading repository history…";
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$2, [v_state, _p$20]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      v_generation.val = _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "generation", _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "generation"), 1));
      const _tmp$3 = v_request.val;
      const _p$21 = "history";
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [v_state, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "action", _1: _p$21 }, { _0: "offset", _1: _M0FP36vectie14moondesk_2dweb6bridge5truth(v_append) ? _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "offset") : 0 }], 2))]);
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
          const _bind$6 = _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS932(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS9008State__0(_cont_param, v_element, v_button, v_message, v_run, v_show_commit, v_load_history, v_state, v_append, v_generation));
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
        return _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS932(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS9008State__0(_payload, v_element, v_button, v_message, v_run, v_show_commit, v_load_history, v_state, v_append, v_generation));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
  };
  v_load_history.val = _p$19;
  const _p$20 = (v_state, v_pull, v_append) => {
    const _p$21 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_append);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$21)) {
      const v_send = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "detail");
      const _tmp$3 = v_element.val;
      const _p$22 = "h4";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "replaceChildren", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_p$22, _M0FP36vectie14moondesk_2dweb6bridge3get(v_pull, "title")])]);
      const _tmp$4 = v_element.val;
      const _p$23 = "details";
      const _p$24 = "";
      const _p$25 = "review-workflow-thread";
      const v_conversation = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [_p$23, _p$24, _p$25]);
      const _tmp$5 = v_element.val;
      const _p$26 = "summary";
      const _p$27 = `Conversation · ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_pull, "comments"), "nodes"), "length"), () => 0))} recent comments`;
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_conversation, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$5, [_p$26, _p$27])]);
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_pull, "comments"), "nodes"), () => _M0FP36vectie14moondesk_2dweb6bridge4list([])));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$6 = 0;
      while (true) {
        const _ = _tmp$6;
        if (_ < _bind$4) {
          const item_24649 = _bind$5[_];
          const _tmp$7 = v_element.val;
          const _p$28 = "article";
          const v_article = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [_p$28]);
          const _tmp$8 = v_element.val;
          const _p$29 = "strong";
          const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$8, [_p$29, _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_24649, "author"), "login"), () => {
            const _p$30 = "Former contributor";
            return _p$30;
          })]);
          const _tmp$10 = v_element.val;
          const _p$30 = "p";
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_article, "append", [_tmp$9, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$10, [_p$30, _M0FP36vectie14moondesk_2dweb6bridge3get(item_24649, "body")])]);
          const _tmp$11 = v_element.val;
          const _p$31 = "a";
          const _p$32 = "Open on GitHub";
          const v_link = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$11, [_p$31, _p$32]);
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_link, "href", _M0FP36vectie14moondesk_2dweb6bridge3get(item_24649, "url"));
          const _p$33 = "_blank";
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_link, "target", _p$33);
          const _p$34 = "noreferrer";
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_link, "rel", _p$34);
          const _tmp$12 = v_button.val;
          const _p$35 = "Add to coding task";
          const _p$36 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_add_finding.val, [_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_review_finding_prompt.val, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "body", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(item_24649, "body") }, { _0: "url", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(item_24649, "url") }], 2))]), _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "status")]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_article, "append", [v_link, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$12, [_p$35, _p$36])]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_conversation, "append", [v_article]);
          _tmp$6 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_pull, "comments"), "pageInfo"), "hasPreviousPage"))) {
        const _tmp$7 = v_element.val;
        const _p$28 = "a";
        const _p$29 = "Read earlier conversation on GitHub";
        const v_older = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [_p$28, _p$29]);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_older, "href", _M0FP36vectie14moondesk_2dweb6bridge3get(v_pull, "url"));
        const _p$30 = "_blank";
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_older, "target", _p$30);
        const _p$31 = "noreferrer";
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_older, "rel", _p$31);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_conversation, "append", [v_older]);
      }
      const _p$28 = `moondesk.review.conversation:${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "workspace"))}:${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "number"))}`;
      const v_draft_key = _p$28;
      const _tmp$7 = v_element.val;
      const _p$29 = "textarea";
      const v_reply = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [_p$29]);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_reply, "rows", 3);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_reply, "value", _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_storage_read.val, [v_draft_key]));
      const _p$30 = "aria-label";
      const _p$31 = "Add a pull request conversation comment";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_reply, "setAttribute", [_p$30, _p$31]);
      const _p$32 = "input";
      const _p$33 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_storage_write.val, [v_draft_key, _M0FP36vectie14moondesk_2dweb6bridge3get(v_reply, "value")]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_reply, "addEventListener", [_p$32, _p$33]);
      const _tmp$8 = v_element.val;
      const _p$34 = "p";
      const v_feedback = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$8, [_p$34]);
      const _p$35 = "role";
      const _p$36 = "status";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_feedback, "setAttribute", [_p$35, _p$36]);
      const _tmp$9 = v_button.val;
      const _p$37 = "Post comment to GitHub";
      const _p$38 = () => {
        const _tmp$10 = v_run.val;
        const _p$39 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
          const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_reply, "value"), "trim", []);
          let _tmp$11;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$11 = _ok._0;
          } else {
            return _bind$6;
          }
          const _p$40 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$11);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$40)) {
            const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_reply, "focus", []);
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _ok._0;
            } else {
              return _bind$7;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
          }
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_send.val, "disabled", true);
          const _p$41 = "Posting comment…";
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_feedback, "textContent", _p$41);
          const _defer = () => {
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_send.val, "disabled", false);
          };
          let _err;
          _L: {
            const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
              const _tmp$12 = v_request.val;
              const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
              const _p$42 = "comment";
              const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$12, [v_state, _tmp$13, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "action", _1: _p$42 }, { _0: "number", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "number") }, { _0: "body", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_reply, "value") }], 3))]);
              let _tmp$14;
              if (_bind$8.$tag === 1) {
                const _ok = _bind$8;
                _tmp$14 = _ok._0;
              } else {
                return _bind$8;
              }
              const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$14, (_cont_param) => {
                let _err$2;
                _L$2: {
                  const _bind$10 = _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS934(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS9288State__0(_cont_param, v_element, v_storage_write, v_conversation, v_draft_key, v_reply, v_feedback));
                  let _bind$11;
                  if (_bind$10.$tag === 1) {
                    const _ok = _bind$10;
                    _bind$11 = _ok._0;
                  } else {
                    const _err$3 = _bind$10;
                    _err$2 = _err$3._0;
                    break _L$2;
                  }
                  if (_bind$11 === undefined) {
                    return;
                  } else {
                    const _Some = _bind$11;
                    const _payload = _Some;
                    _cont$2(_payload);
                    return;
                  }
                }
                _err_cont$2(_err$2);
              }, _err_cont$2);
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
                return _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS934(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS9288State__0(_payload, v_element, v_storage_write, v_conversation, v_draft_key, v_reply, v_feedback));
              } else {
                return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
              }
            }, (_cont_param) => {
              let _err$2;
              _L$2: {
                const _bind$8 = _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS933(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS9238State__2(_cont_param, v_feedback, _defer));
                let _tmp$12;
                if (_bind$8.$tag === 1) {
                  const _ok = _bind$8;
                  _tmp$12 = _ok._0;
                } else {
                  const _err$3 = _bind$8;
                  _err$2 = _err$3._0;
                  break _L$2;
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
              _err_cont(_err$2);
            }, (_cont_param) => {
              let _err$2;
              _L$2: {
                const _bind$8 = _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS933(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS92319_2adefer__try_2f455(_cont_param, _defer));
                let _tmp$12;
                if (_bind$8.$tag === 1) {
                  const _ok = _bind$8;
                  _tmp$12 = _ok._0;
                } else {
                  const _err$3 = _bind$8;
                  _err$2 = _err$3._0;
                  break _L$2;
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
              _err_cont(_err$2);
            });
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
              return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
            } else {
              const _Some = _bind$8;
              const _payload = _Some;
              return _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS933(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS9238State__2(_payload, v_feedback, _defer));
            }
          }
          return _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS933(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS92319_2adefer__try_2f455(_err, _defer));
        });
        return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$10, [v_state, _p$39]);
      };
      v_send.val = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [_p$37, _p$38]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_conversation, "append", [v_reply, v_send.val, v_feedback]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "detail"), "append", [v_conversation]);
    }
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_pull, "reviewThreads"), "nodes"));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$4) {
        const item_26615 = _bind$5[_];
        const v_send = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
        const v_resolve = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
        const _tmp$3 = v_element.val;
        const _p$22 = "section";
        const _p$23 = "";
        const _p$24 = "review-workflow-thread";
        const v_card = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_p$22, _p$23, _p$24]);
        const _tmp$4 = v_element.val;
        const _p$25 = "h5";
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_26615, "path"));
        let _tmp$6;
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(item_26615, "line"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(item_26615, "originalLine")))) {
          const _p$26 = `:${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(item_26615, "line"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(item_26615, "originalLine")))}`;
          _tmp$6 = _p$26;
        } else {
          const _p$26 = "";
          _tmp$6 = _p$26;
        }
        const _p$26 = `${_tmp$5}${_M0FP36vectie14moondesk_2dweb6bridge4text(_tmp$6)}`;
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_card, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [_p$25, _p$26])]);
        const _tmp$7 = v_element.val;
        const _p$27 = "span";
        let _tmp$8;
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(item_26615, "isResolved"))) {
          const _p$28 = "Resolved";
          _tmp$8 = _p$28;
        } else {
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(item_26615, "isOutdated"))) {
            const _p$28 = "Open · earlier revision";
            _tmp$8 = _p$28;
          } else {
            const _p$28 = "Open";
            _tmp$8 = _p$28;
          }
        }
        const v_status = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [_p$27, _tmp$8]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_card, "append", [v_status]);
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_26615, "comments"), "nodes"));
        const _bind$7 = _bind$6.len;
        const _bind$8 = _bind$6.buf;
        let _tmp$9 = 0;
        while (true) {
          const _$2 = _tmp$9;
          if (_$2 < _bind$7) {
            const item_27016 = _bind$8[_$2];
            const _tmp$10 = v_element.val;
            const _p$28 = "article";
            const v_article = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$10, [_p$28]);
            const _tmp$11 = v_element.val;
            const _p$29 = "strong";
            const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$11, [_p$29, _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_27016, "author"), "login"), () => {
              const _p$30 = "Former contributor";
              return _p$30;
            })]);
            const _tmp$13 = v_element.val;
            const _p$30 = "p";
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_article, "append", [_tmp$12, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$13, [_p$30, _M0FP36vectie14moondesk_2dweb6bridge3get(item_27016, "body")])]);
            const _tmp$14 = v_element.val;
            const _p$31 = "a";
            const _p$32 = "Open on GitHub";
            const v_link = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$14, [_p$31, _p$32]);
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_link, "href", _M0FP36vectie14moondesk_2dweb6bridge3get(item_27016, "url"));
            const _p$33 = "_blank";
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_link, "target", _p$33);
            const _p$34 = "noreferrer";
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_link, "rel", _p$34);
            const _tmp$15 = v_button.val;
            const _p$35 = "Ask for this change";
            const _p$36 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_add_finding.val, [_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_review_finding_prompt.val, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "path", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(item_26615, "path") }, { _0: "line", _1: _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(item_26615, "line"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(item_26615, "originalLine")) }, { _0: "body", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(item_27016, "body") }, { _0: "url", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(item_27016, "url") }], 4))]), _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "status"), _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "workspaceId", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "workspace") }, { _0: "path", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(item_26615, "path") }, { _0: "revision", _1: _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_pull, "headRefOid"), () => {
              const _p$37 = "";
              return _p$37;
            }) }], 3))]);
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_article, "append", [v_link, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$15, [_p$35, _p$36])]);
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_card, "append", [v_article]);
            _tmp$9 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_26615, "comments"), "pageInfo"), "hasNextPage"))) {
          const _tmp$10 = v_element.val;
          const _p$28 = "p";
          const _p$29 = "Showing the first 50 comments. Open the discussion on GitHub to see the rest.";
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_card, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$10, [_p$28, _p$29])]);
        }
        const _p$28 = `moondesk.review.reply:${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "workspace"))}:${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_26615, "id"))}`;
        const v_draft_key = _p$28;
        const _tmp$10 = v_element.val;
        const _p$29 = "textarea";
        const v_reply = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$10, [_p$29]);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_reply, "rows", 3);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_reply, "value", _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_storage_read.val, [v_draft_key]));
        const _p$30 = "Reply to this discussion";
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_reply, "placeholder", _p$30);
        const _p$31 = "aria-label";
        const _p$32 = `Reply about ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_26615, "path"))}`;
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_reply, "setAttribute", [_p$31, _p$32]);
        const _p$33 = "input";
        const _p$34 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_storage_write.val, [v_draft_key, _M0FP36vectie14moondesk_2dweb6bridge3get(v_reply, "value")]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_reply, "addEventListener", [_p$33, _p$34]);
        const _tmp$11 = v_element.val;
        const _p$35 = "p";
        const v_feedback = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$11, [_p$35]);
        const _p$36 = "role";
        const _p$37 = "status";
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_feedback, "setAttribute", [_p$36, _p$37]);
        const _tmp$12 = v_button.val;
        const _p$38 = "Post reply to GitHub";
        const _p$39 = () => {
          const _tmp$13 = v_run.val;
          const _p$40 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
            const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_reply, "value"), "trim", []);
            let _tmp$14;
            if (_bind$9.$tag === 1) {
              const _ok = _bind$9;
              _tmp$14 = _ok._0;
            } else {
              return _bind$9;
            }
            const _p$41 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$14);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$41)) {
              const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_reply, "focus", []);
              if (_bind$10.$tag === 1) {
                const _ok = _bind$10;
                _ok._0;
              } else {
                return _bind$10;
              }
              return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
            }
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_send.val, "disabled", true);
            const _p$42 = "Posting reply…";
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_feedback, "textContent", _p$42);
            const _defer = () => {
              _M0FP36vectie14moondesk_2dweb6bridge3put(v_send.val, "disabled", false);
            };
            let _err;
            _L: {
              const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
                const _tmp$15 = v_request.val;
                const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
                const _p$43 = "reply";
                const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$15, [v_state, _tmp$16, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "action", _1: _p$43 }, { _0: "thread_id", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(item_26615, "id") }, { _0: "body", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_reply, "value") }], 3))]);
                let _tmp$17;
                if (_bind$11.$tag === 1) {
                  const _ok = _bind$11;
                  _tmp$17 = _ok._0;
                } else {
                  return _bind$11;
                }
                const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$17, (_cont_param) => {
                  let _err$2;
                  _L$2: {
                    const _bind$13 = _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS936(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS9758State__0(_cont_param, v_element, v_storage_write, v_card, v_draft_key, v_reply, v_feedback));
                    let _bind$14;
                    if (_bind$13.$tag === 1) {
                      const _ok = _bind$13;
                      _bind$14 = _ok._0;
                    } else {
                      const _err$3 = _bind$13;
                      _err$2 = _err$3._0;
                      break _L$2;
                    }
                    if (_bind$14 === undefined) {
                      return;
                    } else {
                      const _Some = _bind$14;
                      const _payload = _Some;
                      _cont$2(_payload);
                      return;
                    }
                  }
                  _err_cont$2(_err$2);
                }, _err_cont$2);
                let _tmp$18;
                if (_bind$12.$tag === 1) {
                  const _ok = _bind$12;
                  _tmp$18 = _ok._0;
                } else {
                  return _bind$12;
                }
                const _tmp$19 = _tmp$18;
                if (_tmp$19.$tag === 1) {
                  const _Some = _tmp$19;
                  const _payload = _Some._0;
                  return _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS936(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS9758State__0(_payload, v_element, v_storage_write, v_card, v_draft_key, v_reply, v_feedback));
                } else {
                  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
                }
              }, (_cont_param) => {
                let _err$2;
                _L$2: {
                  const _bind$11 = _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS935(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS9708State__2(_cont_param, v_feedback, _defer));
                  let _tmp$15;
                  if (_bind$11.$tag === 1) {
                    const _ok = _bind$11;
                    _tmp$15 = _ok._0;
                  } else {
                    const _err$3 = _bind$11;
                    _err$2 = _err$3._0;
                    break _L$2;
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
                _err_cont(_err$2);
              }, (_cont_param) => {
                let _err$2;
                _L$2: {
                  const _bind$11 = _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS935(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS97019_2adefer__try_2f481(_cont_param, _defer));
                  let _tmp$15;
                  if (_bind$11.$tag === 1) {
                    const _ok = _bind$11;
                    _tmp$15 = _ok._0;
                  } else {
                    const _err$3 = _bind$11;
                    _err$2 = _err$3._0;
                    break _L$2;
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
                _err_cont(_err$2);
              });
              let _bind$11;
              if (_bind$10.$tag === 1) {
                const _ok = _bind$10;
                _bind$11 = _ok._0;
              } else {
                const _err$2 = _bind$10;
                _err = _err$2._0;
                break _L;
              }
              if (_bind$11 === undefined) {
                return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
              } else {
                const _Some = _bind$11;
                const _payload = _Some;
                return _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS935(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS9708State__2(_payload, v_feedback, _defer));
              }
            }
            return _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS935(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS97019_2adefer__try_2f481(_err, _defer));
          });
          return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$13, [v_state, _p$40]);
        };
        v_send.val = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$12, [_p$38, _p$39]);
        const _tmp$13 = v_button.val;
        let _tmp$14;
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(item_26615, "isResolved"))) {
          const _p$40 = "Reopen discussion";
          _tmp$14 = _p$40;
        } else {
          const _p$40 = "Resolve discussion";
          _tmp$14 = _p$40;
        }
        const _tmp$15 = _tmp$14;
        const _p$40 = () => {
          const _tmp$16 = v_run.val;
          const _p$41 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_resolve.val, "disabled", true);
            const _defer = () => {
              _M0FP36vectie14moondesk_2dweb6bridge3put(v_resolve.val, "disabled", false);
            };
            let _err;
            _L: {
              const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
                const _tmp$17 = v_request.val;
                const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
                const _p$42 = "resolve";
                const _tmp$19 = { _0: "action", _1: _p$42 };
                const _tmp$20 = { _0: "thread_id", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(item_26615, "id") };
                const _p$43 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(item_26615, "isResolved"));
                const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$17, [v_state, _tmp$18, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$19, _tmp$20, { _0: "resolved", _1: _p$43 }], 3))]);
                let _tmp$21;
                if (_bind$10.$tag === 1) {
                  const _ok = _bind$10;
                  _tmp$21 = _ok._0;
                } else {
                  return _bind$10;
                }
                const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$21, (_cont_param) => {
                  let _err$2;
                  _L$2: {
                    const _bind$12 = _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS938(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS10228State__0(_cont_param, item_26615, v_resolve, v_status, v_feedback));
                    let _bind$13;
                    if (_bind$12.$tag === 1) {
                      const _ok = _bind$12;
                      _bind$13 = _ok._0;
                    } else {
                      const _err$3 = _bind$12;
                      _err$2 = _err$3._0;
                      break _L$2;
                    }
                    if (_bind$13 === undefined) {
                      return;
                    } else {
                      const _Some = _bind$13;
                      const _payload = _Some;
                      _cont$2(_payload);
                      return;
                    }
                  }
                  _err_cont$2(_err$2);
                }, _err_cont$2);
                let _tmp$22;
                if (_bind$11.$tag === 1) {
                  const _ok = _bind$11;
                  _tmp$22 = _ok._0;
                } else {
                  return _bind$11;
                }
                const _tmp$23 = _tmp$22;
                if (_tmp$23.$tag === 1) {
                  const _Some = _tmp$23;
                  const _payload = _Some._0;
                  return _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS938(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS10228State__0(_payload, item_26615, v_resolve, v_status, v_feedback));
                } else {
                  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
                }
              }, (_cont_param) => {
                let _err$2;
                _L$2: {
                  const _bind$10 = _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS937(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS10178State__2(_cont_param, v_feedback, _defer));
                  let _tmp$17;
                  if (_bind$10.$tag === 1) {
                    const _ok = _bind$10;
                    _tmp$17 = _ok._0;
                  } else {
                    const _err$3 = _bind$10;
                    _err$2 = _err$3._0;
                    break _L$2;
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
                _err_cont(_err$2);
              }, (_cont_param) => {
                let _err$2;
                _L$2: {
                  const _bind$10 = _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS937(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS101719_2adefer__try_2f495(_cont_param, _defer));
                  let _tmp$17;
                  if (_bind$10.$tag === 1) {
                    const _ok = _bind$10;
                    _tmp$17 = _ok._0;
                  } else {
                    const _err$3 = _bind$10;
                    _err$2 = _err$3._0;
                    break _L$2;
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
                _err_cont(_err$2);
              });
              let _bind$10;
              if (_bind$9.$tag === 1) {
                const _ok = _bind$9;
                _bind$10 = _ok._0;
              } else {
                const _err$2 = _bind$9;
                _err = _err$2._0;
                break _L;
              }
              if (_bind$10 === undefined) {
                return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
              } else {
                const _Some = _bind$10;
                const _payload = _Some;
                return _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS937(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS10178State__2(_payload, v_feedback, _defer));
              }
            }
            return _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS937(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS101719_2adefer__try_2f495(_err, _defer));
          });
          return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$16, [v_state, _p$41]);
        };
        v_resolve.val = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$13, [_tmp$15, _p$40]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_card, "append", [v_reply, v_send.val, v_resolve.val, v_feedback]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "detail"), "append", [v_card]);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$22 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_pull, "reviewThreads"), "nodes"), "length"));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$22)) {
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "detail");
      const _tmp$4 = v_element.val;
      const _p$23 = "p";
      const _p$24 = "No review discussions on this pull request.";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [_p$23, _p$24])]);
    }
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_pull, "reviewThreads"), "pageInfo"), "hasNextPage"))) {
      const v_more = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const _tmp$3 = v_button.val;
      const _p$23 = "Load more discussions";
      const _p$24 = () => {
        const _tmp$4 = v_run.val;
        const _p$25 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
          const v_generation = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_more.val, "disabled", true);
          v_generation.val = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "generation");
          const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
            const _tmp$5 = v_request.val;
            const _p$26 = "discussions";
            const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$5, [v_state, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "action", _1: _p$26 }, { _0: "number", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "number") }, { _0: "cursor", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_pull, "reviewThreads"), "pageInfo"), "endCursor") }], 3))]);
            let _tmp$6;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$6 = _ok._0;
            } else {
              return _bind$7;
            }
            const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$6, (_cont_param) => {
              let _err;
              _L: {
                const _bind$9 = _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS940(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS10668State__0(_cont_param, v_render_threads, v_state, v_more, v_generation));
                let _bind$10;
                if (_bind$9.$tag === 1) {
                  const _ok = _bind$9;
                  _bind$10 = _ok._0;
                } else {
                  const _err$2 = _bind$9;
                  _err = _err$2._0;
                  break _L;
                }
                if (_bind$10 === undefined) {
                  return;
                } else {
                  const _Some = _bind$10;
                  const _payload = _Some;
                  _cont$2(_payload);
                  return;
                }
              }
              _err_cont$2(_err);
            }, _err_cont$2);
            let _tmp$7;
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              _tmp$7 = _ok._0;
            } else {
              return _bind$8;
            }
            const _tmp$8 = _tmp$7;
            if (_tmp$8.$tag === 1) {
              const _Some = _tmp$8;
              const _payload = _Some._0;
              return _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS940(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS10668State__0(_payload, v_render_threads, v_state, v_more, v_generation));
            } else {
              return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
            }
          }, (_cont_param) => {
            let _err;
            _L: {
              const _bind$7 = _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS939(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS10628State__0(_cont_param, v_more));
              let _tmp$5;
              if (_bind$7.$tag === 1) {
                const _ok = _bind$7;
                _tmp$5 = _ok._0;
              } else {
                const _err$2 = _bind$7;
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
          let _bind$7;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _bind$7 = _ok._0;
          } else {
            return _bind$6;
          }
          if (_bind$7 === undefined) {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          } else {
            const _Some = _bind$7;
            const _payload = _Some;
            return _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS939(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS10628State__0(_payload, v_more));
          }
        });
        return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [v_state, _p$25]);
      };
      v_more.val = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_p$23, _p$24]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "detail"), "append", [v_more.val]);
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_render_threads.val = _p$20;
  const _p$21 = (v_state) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_generation = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    v_generation.val = _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "generation", _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "generation"), 1));
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "list"), "replaceChildren", []);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "detail"), "replaceChildren", []);
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$2 = v_element.val;
    const _p$22 = "label";
    const _p$23 = "Pull request number ";
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$2, [_p$22, _p$23]);
    let v_label;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      v_label = _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$3 = v_element.val;
    const _p$24 = "input";
    const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [_p$24]);
    let v_number;
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      v_number = _ok._0;
    } else {
      return _bind$6;
    }
    const _p$25 = "number";
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_number, "type", _p$25);
    const _p$26 = "1";
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_number, "min", _p$26);
    const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "number"), () => {
      const _p$27 = "";
      return _p$27;
    })]);
    let _tmp$4;
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      _tmp$4 = _ok._0;
    } else {
      return _bind$7;
    }
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_number, "value", _tmp$4);
    const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_label, "append", [v_number]);
    if (_bind$8.$tag === 1) {
      const _ok = _bind$8;
      _ok._0;
    } else {
      return _bind$8;
    }
    const _tmp$5 = v_button.val;
    const _p$27 = "Open discussions";
    const _p$28 = () => {
      const _tmp$6 = v_run.val;
      const _p$29 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
        const v_generation$2 = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6global("Number");
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_number, "value")]);
        let _tmp$8;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$8 = _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$7, "isInteger", [_tmp$8]);
        let _tmp$9;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$9 = _ok._0;
        } else {
          return _bind$10;
        }
        const _p$30 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$9);
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge11alternativeHRPC15error5Error(_p$30, () => {
          const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_number, "value")]);
          let _tmp$10;
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _tmp$10 = _ok._0;
          } else {
            return _bind$12;
          }
          const _p$31 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_tmp$10, 1, "<");
          return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_p$31);
        });
        let _tmp$10;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$10 = _ok._0;
        } else {
          return _bind$11;
        }
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$10)) {
          const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_number, "focus", []);
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _ok._0;
          } else {
            return _bind$12;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
        }
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_number, "value")]);
        let _tmp$11;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$11 = _ok._0;
        } else {
          return _bind$12;
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "number", _tmp$11);
        v_generation$2.val = _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "generation", _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "generation"), 1));
        const _tmp$12 = v_message.val;
        const _p$31 = "Loading review discussions…";
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$12, [v_state, _p$31]);
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _ok._0;
        } else {
          return _bind$13;
        }
        const _tmp$13 = v_request.val;
        const _p$32 = "discussions";
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$13, [v_state, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "action", _1: _p$32 }, { _0: "number", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "number") }], 2))]);
        let _tmp$14;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$14 = _ok._0;
        } else {
          return _bind$14;
        }
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$14, (_cont_param) => {
          let _err;
          _L: {
            const _bind$16 = _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS942(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS10998State__0(_cont_param, v_message, v_render_threads, v_state, v_generation$2));
            let _tmp$15;
            if (_bind$16.$tag === 1) {
              const _ok = _bind$16;
              _tmp$15 = _ok._0;
            } else {
              const _err$2 = _bind$16;
              _err = _err$2._0;
              break _L;
            }
            const _tmp$16 = _tmp$15;
            if (_tmp$16.$tag === 1) {
              const _Some = _tmp$16;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$15;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$15 = _ok._0;
        } else {
          return _bind$15;
        }
        const _tmp$16 = _tmp$15;
        if (_tmp$16.$tag === 1) {
          const _Some = _tmp$16;
          const _payload = _Some._0;
          return _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS942(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS10998State__0(_payload, v_message, v_render_threads, v_state, v_generation$2));
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      });
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [v_state, _p$29]);
    };
    const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$5, [_p$27, _p$28]);
    let v_open;
    if (_bind$9.$tag === 1) {
      const _ok = _bind$9;
      v_open = _ok._0;
    } else {
      return _bind$9;
    }
    const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "list"), "append", [v_label, v_open]);
    if (_bind$10.$tag === 1) {
      const _ok = _bind$10;
      _ok._0;
    } else {
      return _bind$10;
    }
    const _tmp$6 = v_message.val;
    const _p$29 = "Open a pull request to read, reply or resolve review discussions.";
    const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$6, [v_state, _p$29]);
    if (_bind$11.$tag === 1) {
      const _ok = _bind$11;
      _ok._0;
    } else {
      return _bind$11;
    }
    const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6global("fetch");
      const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("encodeURIComponent"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "workspace")]);
      let _tmp$8;
      if (_bind$13.$tag === 1) {
        const _ok = _bind$13;
        _tmp$8 = _ok._0;
      } else {
        return _bind$13;
      }
      const _p$30 = `/api/workspaces/${_M0FP36vectie14moondesk_2dweb6bridge4text(_tmp$8)}/git/github`;
      const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$7, [_p$30]);
      let _tmp$9;
      if (_bind$14.$tag === 1) {
        const _ok = _bind$14;
        _tmp$9 = _ok._0;
      } else {
        return _bind$14;
      }
      const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$9, (_cont_param) => {
        let _err;
        _L: {
          const _bind$16 = _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS943(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS11178State__1(_cont_param, v_button, v_state, v_generation, v_number, v_open, _cont$2, _err_cont$2));
          let _bind$17;
          if (_bind$16.$tag === 1) {
            const _ok = _bind$16;
            _bind$17 = _ok._0;
          } else {
            const _err$2 = _bind$16;
            _err = _err$2._0;
            break _L;
          }
          if (_bind$17 === undefined) {
            return;
          } else {
            const _Some = _bind$17;
            const _payload = _Some;
            _cont$2(_payload);
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$10;
      if (_bind$15.$tag === 1) {
        const _ok = _bind$15;
        _tmp$10 = _ok._0;
      } else {
        return _bind$15;
      }
      const _tmp$11 = _tmp$10;
      if (_tmp$11.$tag === 1) {
        const _Some = _tmp$11;
        const _payload = _Some._0;
        return _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS943(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS11178State__1(_payload, v_button, v_state, v_generation, v_number, v_open, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$13 = _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS941(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS10958State__0(_cont_param));
        let _tmp$7;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$7 = _ok._0;
        } else {
          const _err$2 = _bind$13;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$8 = _tmp$7;
        if (_tmp$8.$tag === 1) {
          const _Some = _tmp$8;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _bind$13;
    if (_bind$12.$tag === 1) {
      const _ok = _bind$12;
      _bind$13 = _ok._0;
    } else {
      return _bind$12;
    }
    if (_bind$13 === undefined) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _Some = _bind$13;
      const _payload = _Some;
      return _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initializeN16_2aasync__driverS941(new _M0DTP36vectie14moondesk_2dweb29review__workflow__runtime__js71_24vectie_2fmoondesk_2dweb_2freview__workflow__runtime__js_2einitializeL5StateS10958State__0(_payload));
    }
  });
  v_load_discussions.val = _p$21;
  const _p$22 = (arg_0) => {
    const v_scope = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_0, () => _M0FP36vectie14moondesk_2dweb6bridge6global("document"));
    const _p$23 = "[data-runtime=\"review-workflow-v1\"]";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(v_scope, "querySelectorAll", [_p$23]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$4) {
        const item_31948 = _bind$5[_];
        _L: {
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_states.val, "has", [item_31948]))) {
            break _L;
          }
          const _tmp$3 = v_element.val;
          const _p$24 = "details";
          const _p$25 = "";
          const _p$26 = "review-workflow";
          const v_root = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_p$24, _p$25, _p$26]);
          const _tmp$4 = v_element.val;
          const _p$27 = "summary";
          const _p$28 = "History & review discussions";
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [_p$27, _p$28])]);
          const _tmp$5 = v_element.val;
          const _p$29 = "div";
          const _p$30 = "";
          const _p$31 = "review-workflow-toolbar";
          const v_tabs = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$5, [_p$29, _p$30, _p$31]);
          const _tmp$6 = v_element.val;
          const _p$32 = "p";
          const v_status = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [_p$32]);
          const _p$33 = "role";
          const _p$34 = "status";
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_status, "setAttribute", [_p$33, _p$34]);
          const _tmp$7 = v_element.val;
          const _p$35 = "div";
          const _p$36 = "";
          const _p$37 = "review-workflow-panes";
          const v_panes = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [_p$35, _p$36, _p$37]);
          const _tmp$8 = v_element.val;
          const _p$38 = "nav";
          const v_list = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$8, [_p$38]);
          const _p$39 = "aria-label";
          const _p$40 = "Review history";
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_list, "setAttribute", [_p$39, _p$40]);
          const _tmp$9 = v_element.val;
          const _p$41 = "div";
          const _p$42 = "";
          const _p$43 = "review-workflow-detail";
          const v_detail = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [_p$41, _p$42, _p$43]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_panes, "append", [v_list, v_detail]);
          const _tmp$10 = { _0: "workspace", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_31948, "dataset"), "workspaceId") };
          const _p$44 = `/api/workspaces/${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("encodeURIComponent"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_31948, "dataset"), "workspaceId")]))}/git/workflow`;
          const v_state = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$10, { _0: "endpoint", _1: _p$44 }, { _0: "root", _1: v_root }, { _0: "status", _1: v_status }, { _0: "list", _1: v_list }, { _0: "detail", _1: v_detail }, { _0: "generation", _1: 0 }, { _0: "commits", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([]) }, { _0: "offset", _1: 0 }], 9));
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_states.val, "set", [item_31948, v_state]);
          const _tmp$11 = v_button.val;
          const _p$45 = "Commit history";
          const _p$46 = () => {
            const _tmp$12 = v_run.val;
            const _p$47 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_load_history.val, [v_state]);
            return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$12, [v_state, _p$47]);
          };
          const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$11, [_p$45, _p$46]);
          const _tmp$13 = v_button.val;
          const _p$47 = "PR discussions";
          const _p$48 = () => {
            const _tmp$14 = v_run.val;
            const _p$49 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_load_discussions.val, [v_state]);
            return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$14, [v_state, _p$49]);
          };
          const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$13, [_p$47, _p$48]);
          const _tmp$15 = v_button.val;
          const _p$49 = "Findings";
          const _p$50 = () => {
            const _tmp$16 = v_run.val;
            const _p$51 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_show_findings.val, [v_state]);
            return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$16, [v_state, _p$51]);
          };
          const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$15, [_p$49, _p$50]);
          const _tmp$17 = v_button.val;
          const _p$51 = "Repository";
          const _p$52 = () => {
            const _tmp$18 = v_run.val;
            const _p$53 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_load_repository.val, [v_state]);
            return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$18, [v_state, _p$53]);
          };
          const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$17, [_p$51, _p$52]);
          const _tmp$19 = v_button.val;
          const _p$53 = "Agent review";
          const _p$54 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_show_agent_review.val, [v_state]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_tabs, "append", [_tmp$12, _tmp$14, _tmp$16, _tmp$18, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$19, [_p$53, _p$54])]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "append", [v_tabs, v_status, v_panes]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(item_31948, "append", [v_root]);
          const _p$55 = "toggle";
          const _p$56 = () => {
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "open"), () => {
              const _p$57 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "started"));
              return _p$57;
            }))) {
              _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "started", true);
              const _tmp$20 = v_run.val;
              const _p$57 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_load_history.val, [v_state]);
              _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$20, [v_state, _p$57]);
            }
            return _M0FP36vectie14moondesk_2dweb6bridge7missing;
          };
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "addEventListener", [_p$55, _p$56]);
          break _L;
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$24 = "[data-review-finding]";
    const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(v_scope, "querySelectorAll", [_p$24]));
    const _bind$7 = _bind$6.len;
    const _bind$8 = _bind$6.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$7) {
        const item_33352 = _bind$8[_];
        _L: {
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_33352, "dataset"), "reviewFindingInstalled"))) {
            break _L;
          }
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(item_33352, "dataset");
          const _p$25 = "true";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$4, "reviewFindingInstalled", _p$25);
          const _tmp$5 = v_element.val;
          const _p$26 = "span";
          const v_status = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$5, [_p$26]);
          const _p$27 = "role";
          const _p$28 = "status";
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_status, "setAttribute", [_p$27, _p$28]);
          const _tmp$6 = v_button.val;
          const _p$29 = "Ask for this change";
          const _p$30 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_add_finding.val, [_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_review_finding_prompt.val, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "path", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_33352, "dataset"), "path") }, { _0: "line", _1: _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_33352, "dataset"), "line")]), () => {
            const _p$31 = "";
            return _p$31;
          }) }, { _0: "body", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_33352, "dataset"), "reviewFinding") }], 3))]), v_status, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "path", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_33352, "dataset"), "path") }, { _0: "revision", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_33352, "dataset"), "revision") }], 2))]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(item_33352, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [_p$29, _p$30]), v_status]);
          break _L;
        }
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_enhance_review_workflow.val = _p$22;
  const _p$23 = () => {
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("globalThis");
    const _p$24 = "moondesk:context-submitted";
    const _p$25 = (v_event) => _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "saveReviewFindings"), [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "linkSubmittedFindings"), [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "readReviewFindings"), []), _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "detail")])]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "addEventListener", [_p$24, _p$25]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_enhance_review_workflow.val, []);
    const v_observer = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("MutationObserver"), [_M0FP36vectie14moondesk_2dweb20workspace__observers19outside__transcript(v_enhance_review_workflow.val)]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_observer, "observe", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "body"), _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "childList", _1: true }, { _0: "subtree", _1: true }], 2))]);
    const _p$26 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_observer, "disconnect", []);
    return _p$26;
  };
  v_install_review_workflow.val = _p$23;
  v_states.val = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("WeakMap"), []);
  const _p$24 = (v_tag, v_text, v_class_name) => {
    const v_node = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "createElement", [v_tag]);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_text)) {
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_node, "textContent", v_text);
    }
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_class_name)) {
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_node, "className", v_class_name);
    }
    return v_node;
  };
  v_element.val = _p$24;
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "reviewDiffSections", _1: v_review_diff_sections.val }, { _0: "reviewFindingPrompt", _1: v_review_finding_prompt.val }, { _0: "reviewDiffPairs", _1: v_review_diff_pairs.val }, { _0: "reviewJsonChanges", _1: v_review_json_changes.val }, { _0: "reviewChangedTokens", _1: v_review_changed_tokens.val }, { _0: "reviewAgentPrompt", _1: v_review_agent_prompt.val }, { _0: "enhanceReviewWorkflow", _1: v_enhance_review_workflow.val }, { _0: "installReviewWorkflow", _1: v_install_review_workflow.val }], 8));
}

const deskModule = _M0FP36vectie14moondesk_2dweb29review__workflow__runtime__js10initialize({"readReviewFindings": deskImport0["readReviewFindings"], "saveReviewFindings": deskImport0["saveReviewFindings"], "linkSubmittedFindings": deskImport0["linkSubmittedFindings"], "reconcileReviewFinding": deskImport0["reconcileReviewFinding"]});
export const reviewDiffSections = deskModule["reviewDiffSections"];
export const reviewFindingPrompt = deskModule["reviewFindingPrompt"];
export const reviewDiffPairs = deskModule["reviewDiffPairs"];
export const reviewJsonChanges = deskModule["reviewJsonChanges"];
export const reviewChangedTokens = deskModule["reviewChangedTokens"];
export const reviewAgentPrompt = deskModule["reviewAgentPrompt"];
export const enhanceReviewWorkflow = deskModule["enhanceReviewWorkflow"];
export const installReviewWorkflow = deskModule["installReviewWorkflow"];
