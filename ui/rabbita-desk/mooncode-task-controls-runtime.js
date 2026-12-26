// Generated from ui/desk-web/mooncode_task_controls_runtime_js/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "./ui-icons.js"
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
function _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE2Ok.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS2298State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS2298State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS22912_2atry_2f186(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS22912_2atry_2f186.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js79_24vectie_2fmoondesk_2dweb_2fmooncode__task__controls__runtime__js_2einitializeL5StateS2748State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js79_24vectie_2fmoondesk_2dweb_2fmooncode__task__controls__runtime__js_2einitializeL5StateS2748State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js79_24vectie_2fmoondesk_2dweb_2fmooncode__task__controls__runtime__js_2einitializeL5StateS27419_2adefer__try_2f184(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js79_24vectie_2fmoondesk_2dweb_2fmooncode__task__controls__runtime__js_2einitializeL5StateS27419_2adefer__try_2f184.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js79_24vectie_2fmoondesk_2dweb_2fmooncode__task__controls__runtime__js_2einitializeL5StateS2748State__2(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js79_24vectie_2fmoondesk_2dweb_2fmooncode__task__controls__runtime__js_2einitializeL5StateS2748State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js79_24vectie_2fmoondesk_2dweb_2fmooncode__task__controls__runtime__js_2einitializeL5StateS2798State__0(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js79_24vectie_2fmoondesk_2dweb_2fmooncode__task__controls__runtime__js_2einitializeL5StateS2798State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js79_24vectie_2fmoondesk_2dweb_2fmooncode__task__controls__runtime__js_2einitializeL5StateS2798State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
_M0DTP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js79_24vectie_2fmoondesk_2dweb_2fmooncode__task__controls__runtime__js_2einitializeL5StateS2798State__1.prototype.$tag = 1;
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js79_24vectie_2fmoondesk_2dweb_2fmooncode__task__controls__runtime__js_2einitializeL5StateS2598State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js79_24vectie_2fmoondesk_2dweb_2fmooncode__task__controls__runtime__js_2einitializeL5StateS2598State__0.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js79_24vectie_2fmoondesk_2dweb_2fmooncode__task__controls__runtime__js_2einitializeL5StateS3498State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js79_24vectie_2fmoondesk_2dweb_2fmooncode__task__controls__runtime__js_2einitializeL5StateS3498State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js79_24vectie_2fmoondesk_2dweb_2fmooncode__task__controls__runtime__js_2einitializeL5StateS3688State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js79_24vectie_2fmoondesk_2dweb_2fmooncode__task__controls__runtime__js_2einitializeL5StateS3688State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js79_24vectie_2fmoondesk_2dweb_2fmooncode__task__controls__runtime__js_2einitializeL5StateS3648State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js79_24vectie_2fmoondesk_2dweb_2fmooncode__task__controls__runtime__js_2einitializeL5StateS3648State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js79_24vectie_2fmoondesk_2dweb_2fmooncode__task__controls__runtime__js_2einitializeL5StateS3998State__0(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js79_24vectie_2fmoondesk_2dweb_2fmooncode__task__controls__runtime__js_2einitializeL5StateS3998State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js79_24vectie_2fmoondesk_2dweb_2fmooncode__task__controls__runtime__js_2einitializeL5StateS3958State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js79_24vectie_2fmoondesk_2dweb_2fmooncode__task__controls__runtime__js_2einitializeL5StateS3958State__0.prototype.$tag = 0;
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
function _M0FP36vectie14moondesk_2dweb6bridge11alternative(item, f) {
  return _M0FP36vectie14moondesk_2dweb6bridge5truth(item) ? item : f();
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
function _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS794(_state) {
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
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS794(new _M0DTP36vectie14moondesk_2dweb6bridge42_24vectie_2fmoondesk_2dweb_2fbridge_2ewaitL5StateS2008State__0(_cont_param));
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
    return _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS794(new _M0DTP36vectie14moondesk_2dweb6bridge42_24vectie_2fmoondesk_2dweb_2fbridge_2ewaitL5StateS2008State__0(_payload));
  } else {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  }
}
function _M0FP36vectie14moondesk_2dweb6bridge6reject(error) {
  return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Promise"), "reject", [error]);
}
function _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS813(_state) {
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
          const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS813(new _M0DTP36vectie14moondesk_2dweb6bridge45_24vectie_2fmoondesk_2dweb_2fbridge_2epromiseL5StateS21412_2atry_2f151(_cont_param));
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
    return _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS813(new _M0DTP36vectie14moondesk_2dweb6bridge45_24vectie_2fmoondesk_2dweb_2fbridge_2epromiseL5StateS21412_2atry_2f151(_err));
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
function _M0FP36vectie14moondesk_2dweb6bridge12loose__equal(a, b) {
  return !_M0FP36vectie14moondesk_2dweb6bridge7present(a) || !_M0FP36vectie14moondesk_2dweb6bridge7present(b) ? !_M0FP36vectie14moondesk_2dweb6bridge7present(a) && !_M0FP36vectie14moondesk_2dweb6bridge7present(b) : _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(a) || _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(b) ? _M0FP36vectie14moondesk_2dweb6bridge6number(a) === _M0FP36vectie14moondesk_2dweb6bridge6number(b) : _M0FP36vectie14moondesk_2dweb6bridge5equal(a, b);
}
function _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(callback, args) {
  return _M0FP36vectie14moondesk_2dweb6bridge7checked(() => _M0FP36vectie14moondesk_2dweb6bridge6invoke(callback, args));
}
function _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS845(_state) {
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
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS845(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS2298State__0(_cont_param));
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
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS845(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS22912_2atry_2f186(_cont_param));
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
      return _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS845(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS2298State__0(_payload));
    }
  }
  return _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS845(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS22912_2atry_2f186(_err));
}
function _M0FP36vectie14moondesk_2dweb6bridge7resolve(item, _cont, _err_cont) {
  return _M0FP36vectie14moondesk_2dweb6bridge4wait(() => item, _cont, _err_cont);
}
function _M0FP36vectie14moondesk_2dweb6bridge13checked__call(target, key, args) {
  return _M0FP36vectie14moondesk_2dweb6bridge7checked(() => _M0FP36vectie14moondesk_2dweb6bridge4call(target, key, args));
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
function _M0FP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js10initializeN16_2aasync__driverS889(_state) {
  const _State_0 = _state;
  const v_response = _State_0._1;
  const _cont_param = _State_0._0;
  const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_response, "ok"));
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$2)) {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Error"), [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "message"), () => {
      const _p$3 = "Could not load this image";
      return _p$3;
    })]);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$2);
    let _tmp$3;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$3 = _ok._0;
    } else {
      return _bind$4;
    }
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$3));
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_cont_param));
}
function _M0FP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js10initializeN16_2aasync__driverS890(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$defer_try$47$184 = _state$2;
        const _defer = _$42$defer_try$47$184._1;
        const _err = _$42$defer_try$47$184._0;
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
        const _defer$2 = _State_2._4;
        const v_payload = _State_2._3;
        const v_status = _State_2._2;
        const v_inspection_failed = _State_2._1;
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
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_payload, "action");
          const _p$2 = "inspect";
          const _p$3 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$2);
          v_inspection_failed.val = _p$3;
          v_inspection_failed.val;
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_status.val, "textContent", _M0FP36vectie14moondesk_2dweb6bridge3get(_failure, "message"));
          let _err$2;
          _L$2: {
            _L$3: {
              const _tmp$4 = v_status.val;
              const _p$4 = "role";
              const _p$5 = "alert";
              const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$4, "setAttribute", [_p$4, _p$5]);
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                _ok._0;
              } else {
                const _err$3 = _bind$4;
                _err$2 = _err$3._0;
                break _L$3;
              }
              break _L$2;
            }
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js79_24vectie_2fmoondesk_2dweb_2fmooncode__task__controls__runtime__js_2einitializeL5StateS27419_2adefer__try_2f184(_err$2, _defer$2);
            continue _L;
          }
        }
        const _bind$4 = _defer$2();
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js79_24vectie_2fmoondesk_2dweb_2fmooncode__task__controls__runtime__js_2einitializeL5StateS2748State__0(_defer_result);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js10initializeN16_2aasync__driverS891(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_response = _State_0._10;
      const v_silent = _State_0._9;
      const v_success = _State_0._8;
      const v_render = _State_0._7;
      const v_open_session = _State_0._6;
      const v_status = _State_0._5;
      const v_inspection_failed = _State_0._4;
      const v_state = _State_0._3;
      const v_id = _State_0._2;
      const v_root = _State_0._1;
      const _cont_param = _State_0._0;
      const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_response, "ok"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$2)) {
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Error"), [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "message"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "error"), "message")), () => {
          const _p$3 = "Could not update this task";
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
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$4));
      }
      const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "isConnected"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$3, () => {
        const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "dataset"), "sessionId"), v_id.val);
        return _p$4;
      }))) {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      v_inspection_failed.val = false;
      v_inspection_failed.val;
      v_state.val = _cont_param;
      v_state.val;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "forked_from"))) {
        const _tmp$3 = v_status.val;
        const _p$4 = "New conversation ready.";
        _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "textContent", _p$4);
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_open_session.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "session_id"), _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "draft"), () => {
          const _p$5 = "";
          return _p$5;
        }), _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "draft_images"), () => _M0FP36vectie14moondesk_2dweb6bridge4list([]))]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
      } else {
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_render.val, []);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_silent);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$4)) {
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_status.val, "textContent", v_success);
        }
      }
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._11;
      const _cont = _State_1._10;
      const v_silent = _State_1._9;
      const v_success = _State_1._8;
      const v_render = _State_1._7;
      const v_open_session = _State_1._6;
      const v_status = _State_1._5;
      const v_inspection_failed = _State_1._4;
      const v_state = _State_1._3;
      const v_id = _State_1._2;
      const v_root = _State_1._1;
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
          const _bind$5 = _M0FP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js10initializeN16_2aasync__driverS891(new _M0DTP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js79_24vectie_2fmoondesk_2dweb_2fmooncode__task__controls__runtime__js_2einitializeL5StateS2798State__0(_cont_param$2, v_root, v_id, v_state, v_inspection_failed, v_status, v_open_session, v_render, v_success, v_silent, _cont_param));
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
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js79_24vectie_2fmoondesk_2dweb_2fmooncode__task__controls__runtime__js_2einitializeL5StateS2798State__0(_payload, v_root, v_id, v_state, v_inspection_failed, v_status, v_open_session, v_render, v_success, v_silent, _cont_param);
        continue;
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js10initializeN16_2aasync__driverS892(_state) {
  const _State_0 = _state;
  const v_plan = _State_0._1;
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
  const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("CustomEvent");
  const _p$2 = "moondesk:add-context";
  const _p$3 = "plan";
  const _tmp$4 = { _0: "kind", _1: _p$3 };
  const _p$4 = "Working plan";
  const _tmp$5 = { _0: "label", _1: _p$4 };
  const _p$5 = `Implement this plan:\n${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_plan.val, "value"))}`;
  const _tmp$6 = { _0: "text", _1: _p$5 };
  const _p$6 = "change";
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$3, [_p$2, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "detail", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, _tmp$6, { _0: "action", _1: _p$6 }], 4)) }], 1))]);
  let _tmp$7;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$7 = _ok._0;
  } else {
    return _bind$3;
  }
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$2, "dispatchEvent", [_tmp$7]);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js10initializeN16_2aasync__driverS893(_state) {
  const _State_0 = _state;
  const v_status = _State_0._1;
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
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_status.val, "textContent", _M0FP36vectie14moondesk_2dweb6bridge3get(_failure, "message"));
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js10initializeN16_2aasync__driverS894(_state) {
  const _State_0 = _state;
  const v_status = _State_0._2;
  const v_image_inputs = _State_0._1;
  const _cont_param = _State_0._0;
  v_image_inputs.val = _cont_param;
  const _tmp$2 = v_status.val;
  const _p$2 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_image_inputs.val, "length"))} reference image(s) ready.`;
  _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$2, "textContent", _p$2);
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js10initializeN16_2aasync__driverS895(_state) {
  const _State_0 = _state;
  const v_status = _State_0._1;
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
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_status.val, "textContent", _M0FP36vectie14moondesk_2dweb6bridge3get(_failure, "message"));
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js10initializeN16_2aasync__driverS896(_state) {
  const _State_0 = _state;
  const v_path = _State_0._5;
  const v_render = _State_0._4;
  const v_status = _State_0._3;
  const v_image_inputs = _State_0._2;
  const v_drafts = _State_0._1;
  const _cont_param = _State_0._0;
  const _p$2 = "image";
  const _tmp$2 = { _0: "type", _1: _p$2 };
  const _p$3 = "/";
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_path, "split", [_p$3]);
  let _tmp$3;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$3 = _ok._0;
  } else {
    return _bind$3;
  }
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "pop", []);
  let _tmp$4;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _tmp$4 = _ok._0;
  } else {
    return _bind$4;
  }
  v_image_inputs.val = _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, { _0: "name", _1: _tmp$4 }, { _0: "media_type", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "media_type") }, { _0: "data_base64", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "data_base64") }], 4))]);
  v_image_inputs.val;
  const _tmp$5 = v_drafts.val;
  const _p$4 = "Describe the image or the changes you want";
  const _p$5 = "";
  const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "set", [_p$4, _p$5]);
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _ok._0;
  } else {
    return _bind$5;
  }
  const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_render.val, []);
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _ok._0;
  } else {
    return _bind$6;
  }
  const _tmp$6 = v_status.val;
  const _p$6 = "Image selected. Describe what you want to change.";
  _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$6, "textContent", _p$6);
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js10initialize(bindings) {
  const v_install_moon_code_task_controls = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _p$2 = () => {
    const v_mounted = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_mount = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _p$3 = (v_root) => {
      const v_id = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const v_state = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const v_loading = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const v_drafts = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const v_revealed_questions = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const v_image_inputs = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const v_image_cache = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const v_inspection_failed = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const v_status = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const v_content = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const v_element = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const v_button = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const v_icon_button = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const v_state_label = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const v_field = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const v_section = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const v_open_session = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const v_load_image = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const v_request = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const v_render = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const v_refresh = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const _p$4 = (v_path) => {
        const _p$5 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_image_cache.val, "has", [v_path]));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$5)) {
          const _tmp$2 = v_image_cache.val;
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("fetch");
          const _p$6 = `/api/mooncode/sessions/${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("encodeURIComponent"), [v_id.val]))}/task-controls`;
          const _p$7 = "POST";
          const _tmp$4 = { _0: "method", _1: _p$7 };
          const _p$8 = "application/json";
          const _tmp$5 = { _0: "headers", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "Content-Type", _1: _p$8 }], 1)) };
          const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
          const _p$9 = "load_image";
          const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_p$6, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, { _0: "body", _1: _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "stringify", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "action", _1: _p$9 }, { _0: "path", _1: v_path }], 2))]) }], 3))]);
          const _p$10 = (v_response) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
            const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_response, "json", []);
            let _tmp$8;
            if (_bind$3.$tag === 1) {
              const _ok = _bind$3;
              _tmp$8 = _ok._0;
            } else {
              return _bind$3;
            }
            const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$8, (_cont_param) => {
              let _err;
              _L: {
                const _bind$5 = _M0FP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js10initializeN16_2aasync__driverS889(new _M0DTP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js79_24vectie_2fmoondesk_2dweb_2fmooncode__task__controls__runtime__js_2einitializeL5StateS2598State__0(_cont_param, v_response));
                let _tmp$9;
                if (_bind$5.$tag === 1) {
                  const _ok = _bind$5;
                  _tmp$9 = _ok._0;
                } else {
                  const _err$2 = _bind$5;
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
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp$9 = _ok._0;
            } else {
              return _bind$4;
            }
            const _tmp$10 = _tmp$9;
            if (_tmp$10.$tag === 1) {
              const _Some = _tmp$10;
              const _payload = _Some._0;
              return _M0FP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js10initializeN16_2aasync__driverS889(new _M0DTP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js79_24vectie_2fmoondesk_2dweb_2fmooncode__task__controls__runtime__js_2einitializeL5StateS2598State__0(_payload, v_response));
            } else {
              return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
            }
          });
          const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "then", [_p$10]);
          const _p$11 = (v_error) => {
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_image_cache.val, "delete", [v_path]);
            return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(v_error);
          };
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "set", [v_path, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "catch", [_p$11])]);
        }
        return _M0FP36vectie14moondesk_2dweb6bridge4call(v_image_cache.val, "get", [v_path]);
      };
      v_load_image.val = _p$4;
      const _p$5 = (v_payload, arg_1, arg_2) => {
        const v_success = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => {
          const _p$6 = "";
          return _p$6;
        });
        const v_silent = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_2, () => false);
        return _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_loading.val)) {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
          }
          v_loading.val = true;
          v_loading.val;
          const _p$6 = "aria-busy";
          const _p$7 = "true";
          const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_root, "setAttribute", [_p$6, _p$7]);
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _ok._0;
          } else {
            return _bind$3;
          }
          const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_silent);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$8)) {
            const _tmp$2 = v_status.val;
            let _tmp$3;
            const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_payload, "action");
            const _p$9 = "inspect";
            const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$4, _p$9);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$10)) {
              const _p$11 = "Loading task…";
              _tmp$3 = _p$11;
            } else {
              const _p$11 = "Saving…";
              _tmp$3 = _p$11;
            }
            _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$2, "textContent", _tmp$3);
          }
          const _defer = () => {
            v_loading.val = false;
            v_loading.val;
            const _p$9 = "aria-busy";
            const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_root, "removeAttribute", [_p$9]);
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _ok._0;
            } else {
              return _bind$4;
            }
            return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(undefined);
          };
          let _err;
          _L: {
            const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
              const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("fetch");
              const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("encodeURIComponent"), [v_id.val]);
              let _tmp$3;
              if (_bind$5.$tag === 1) {
                const _ok = _bind$5;
                _tmp$3 = _ok._0;
              } else {
                return _bind$5;
              }
              const _p$9 = `/api/mooncode/sessions/${_M0FP36vectie14moondesk_2dweb6bridge4text(_tmp$3)}/task-controls`;
              const _p$10 = "POST";
              const _tmp$4 = { _0: "method", _1: _p$10 };
              const _p$11 = "application/json";
              const _tmp$5 = { _0: "headers", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "Content-Type", _1: _p$11 }], 1)) };
              const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_payload]);
              let _tmp$6;
              if (_bind$6.$tag === 1) {
                const _ok = _bind$6;
                _tmp$6 = _ok._0;
              } else {
                return _bind$6;
              }
              const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$2, [_p$9, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, { _0: "body", _1: _tmp$6 }], 3))]);
              let _tmp$7;
              if (_bind$7.$tag === 1) {
                const _ok = _bind$7;
                _tmp$7 = _ok._0;
              } else {
                return _bind$7;
              }
              const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$7, (_cont_param) => {
                let _err$2;
                _L$2: {
                  const _bind$9 = _M0FP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js10initializeN16_2aasync__driverS891(new _M0DTP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js79_24vectie_2fmoondesk_2dweb_2fmooncode__task__controls__runtime__js_2einitializeL5StateS2798State__1(_cont_param, v_root, v_id, v_state, v_inspection_failed, v_status, v_open_session, v_render, v_success, v_silent, _cont$2, _err_cont$2));
                  let _bind$10;
                  if (_bind$9.$tag === 1) {
                    const _ok = _bind$9;
                    _bind$10 = _ok._0;
                  } else {
                    const _err$3 = _bind$9;
                    _err$2 = _err$3._0;
                    break _L$2;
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
                _err_cont$2(_err$2);
              }, _err_cont$2);
              let _tmp$8;
              if (_bind$8.$tag === 1) {
                const _ok = _bind$8;
                _tmp$8 = _ok._0;
              } else {
                return _bind$8;
              }
              const _tmp$9 = _tmp$8;
              if (_tmp$9.$tag === 1) {
                const _Some = _tmp$9;
                const _payload = _Some._0;
                return _M0FP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js10initializeN16_2aasync__driverS891(new _M0DTP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js79_24vectie_2fmoondesk_2dweb_2fmooncode__task__controls__runtime__js_2einitializeL5StateS2798State__1(_payload, v_root, v_id, v_state, v_inspection_failed, v_status, v_open_session, v_render, v_success, v_silent, _cont$2, _err_cont$2));
              } else {
                return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
              }
            }, (_cont_param) => {
              let _err$2;
              _L$2: {
                const _bind$5 = _M0FP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js10initializeN16_2aasync__driverS890(new _M0DTP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js79_24vectie_2fmoondesk_2dweb_2fmooncode__task__controls__runtime__js_2einitializeL5StateS2748State__2(_cont_param, v_inspection_failed, v_status, v_payload, _defer));
                let _tmp$2;
                if (_bind$5.$tag === 1) {
                  const _ok = _bind$5;
                  _tmp$2 = _ok._0;
                } else {
                  const _err$3 = _bind$5;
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
                const _bind$5 = _M0FP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js10initializeN16_2aasync__driverS890(new _M0DTP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js79_24vectie_2fmoondesk_2dweb_2fmooncode__task__controls__runtime__js_2einitializeL5StateS27419_2adefer__try_2f184(_cont_param, _defer));
                let _tmp$2;
                if (_bind$5.$tag === 1) {
                  const _ok = _bind$5;
                  _tmp$2 = _ok._0;
                } else {
                  const _err$3 = _bind$5;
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
            let _bind$5;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _bind$5 = _ok._0;
            } else {
              const _err$2 = _bind$4;
              _err = _err$2._0;
              break _L;
            }
            if (_bind$5 === undefined) {
              return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
            } else {
              const _Some = _bind$5;
              const _payload = _Some;
              return _M0FP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js10initializeN16_2aasync__driverS890(new _M0DTP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js79_24vectie_2fmoondesk_2dweb_2fmooncode__task__controls__runtime__js_2einitializeL5StateS2748State__2(_payload, v_inspection_failed, v_status, v_payload, _defer));
            }
          }
          return _M0FP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js10initializeN16_2aasync__driverS890(new _M0DTP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js79_24vectie_2fmoondesk_2dweb_2fmooncode__task__controls__runtime__js_2einitializeL5StateS27419_2adefer__try_2f184(_err, _defer));
        });
      };
      v_request.val = _p$5;
      const _p$6 = () => {
        const v_queue = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
        const v_plan = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
        const v_title = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
        const v_context = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
        const v_measured = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
        const v_recap = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_content.val, "replaceChildren", []);
        const _tmp$2 = v_status.val;
        const _p$7 = "role";
        const _p$8 = "status";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "setAttribute", [_p$7, _p$8]);
        const _tmp$3 = v_element.val;
        const _p$9 = "div";
        const _p$10 = "mooncode-task-actions";
        const v_toolbar = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_p$9, _M0FP36vectie14moondesk_2dweb6bridge11null__value, _p$10]);
        const _tmp$4 = v_button.val;
        const _p$11 = "Refresh";
        const _p$12 = () => {
          const _tmp$5 = v_request.val;
          const _p$13 = "inspect";
          return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$5, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "action", _1: _p$13 }], 1))]);
        };
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_toolbar, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [_p$11, _p$12])]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_content.val, "append", [v_toolbar]);
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "questions"), () => _M0FP36vectie14moondesk_2dweb6bridge4list([])));
        const _bind$4 = _bind$3.len;
        const _bind$5 = _bind$3.buf;
        let _tmp$5 = 0;
        while (true) {
          const _ = _tmp$5;
          if (_ < _bind$4) {
            const item_4777 = _bind$5[_];
            const v_answer = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
            const _tmp$6 = v_element.val;
            const _p$13 = "section";
            const _p$14 = "mooncode-task-question";
            const v_card = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [_p$13, _M0FP36vectie14moondesk_2dweb6bridge11null__value, _p$14]);
            const _tmp$7 = v_element.val;
            const _p$15 = "h4";
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_card, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [_p$15, _M0FP36vectie14moondesk_2dweb6bridge3get(item_4777, "question")])]);
            const _p$16 = (v_text) => {
              const _tmp$8 = v_request.val;
              const _p$17 = "answer_question";
              const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "action", _1: _p$17 }, { _0: "question_id", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(item_4777, "question_id") }, { _0: "answer", _1: v_text }], 3));
              const _p$18 = "Answer sent. Work will continue.";
              return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$8, [_tmp$9, _p$18]);
            };
            v_answer.val = _p$16;
            const _tmp$8 = v_element.val;
            const _p$17 = "div";
            const _p$18 = "mooncode-task-actions";
            const v_choices = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$8, [_p$17, _M0FP36vectie14moondesk_2dweb6bridge11null__value, _p$18]);
            const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(item_4777, "options"), () => _M0FP36vectie14moondesk_2dweb6bridge4list([])));
            const _bind$7 = _bind$6.len;
            const _bind$8 = _bind$6.buf;
            let _tmp$9 = 0;
            while (true) {
              const _$2 = _tmp$9;
              if (_$2 < _bind$7) {
                const item_5184 = _bind$8[_$2];
                const _tmp$10 = v_button.val;
                const _p$19 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_answer.val, [item_5184]);
                _M0FP36vectie14moondesk_2dweb6bridge4call(v_choices, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$10, [item_5184, _p$19])]);
                _tmp$9 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const _tmp$10 = v_field.val;
            const _p$19 = "Your answer";
            const _p$20 = "";
            const group_5296 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$10, [_p$19, _p$20, 2, _M0FP36vectie14moondesk_2dweb6bridge3get(item_4777, "question_id")]);
            const v_label = _M0FP36vectie14moondesk_2dweb6bridge3get(group_5296, "0");
            const v_input = _M0FP36vectie14moondesk_2dweb6bridge3get(group_5296, "1");
            const _tmp$11 = v_button.val;
            const _p$21 = "Send answer";
            const _p$22 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_answer.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_input, "value")]);
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_card, "append", [v_choices, v_label, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$11, [_p$21, _p$22])]);
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_content.val, "append", [v_card]);
            const _p$23 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_revealed_questions.val, "has", [_M0FP36vectie14moondesk_2dweb6bridge3get(item_4777, "question_id")]));
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$23)) {
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_revealed_questions.val, "add", [_M0FP36vectie14moondesk_2dweb6bridge3get(item_4777, "question_id")]);
              const _p$24 = "details.code-task-inspector";
              const v_inspector = _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "closest", [_p$24]);
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_inspector)) {
                _M0FP36vectie14moondesk_2dweb6bridge3put(v_inspector, "open", true);
                const _p$25 = "nearest";
                _M0FP36vectie14moondesk_2dweb6bridge10method__if(v_card, "scrollIntoView", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "block", _1: _p$25 }], 1))]);
              }
            }
            _tmp$5 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _tmp$6 = v_section.val;
        let _tmp$7;
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "queue"), "length"))) {
          const _p$13 = ` · ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "queue"), "length"))}`;
          _tmp$7 = _p$13;
        } else {
          const _p$13 = "";
          _tmp$7 = _p$13;
        }
        const _p$13 = `Up next${_M0FP36vectie14moondesk_2dweb6bridge4text(_tmp$7)}`;
        const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "queue"), "length"), 0, ">");
        v_queue.val = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [_p$13, _p$14]);
        const _p$15 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "queue"), "length"));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$15)) {
          const _tmp$8 = v_queue.val;
          const _tmp$9 = v_element.val;
          const _p$16 = "p";
          const _p$17 = "No queued messages.";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [_p$16, _p$17])]);
        }
        const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "queue");
        const _p$16 = (v_item, v_index) => {
          const _tmp$9 = v_element.val;
          const _p$17 = "div";
          const _p$18 = "mooncode-task-queue-item";
          const v_card = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [_p$17, _M0FP36vectie14moondesk_2dweb6bridge11null__value, _p$18]);
          const _tmp$10 = v_field.val;
          const _p$19 = `Message ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3add(v_index, 1))}`;
          const group_6140 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$10, [_p$19, _M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "message"), 3, _M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "id")]);
          const v_label = _M0FP36vectie14moondesk_2dweb6bridge3get(group_6140, "0");
          const v_input = _M0FP36vectie14moondesk_2dweb6bridge3get(group_6140, "1");
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_card, "append", [v_label]);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "image_count"))) {
            const _tmp$11 = v_element.val;
            const _p$20 = "small";
            const _p$21 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "image_count"))} image attachment(s) retained`;
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_card, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$11, [_p$20, _p$21])]);
          }
          const _tmp$11 = v_element.val;
          const _p$20 = "div";
          const _p$21 = "mooncode-task-actions";
          const v_actions = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$11, [_p$20, _M0FP36vectie14moondesk_2dweb6bridge11null__value, _p$21]);
          const _tmp$12 = v_button.val;
          const _p$22 = "Save edit";
          const _p$23 = () => {
            const _tmp$13 = v_request.val;
            const _p$24 = "edit";
            const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "action", _1: _p$24 }, { _0: "target_command_id", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "id") }, { _0: "message", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_input, "value") }], 3));
            const _p$25 = "Queued message updated.";
            return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$13, [_tmp$14, _p$25]);
          };
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_actions, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$12, [_p$22, _p$23])]);
          const _p$24 = (v_direction) => {
            const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "queue");
            const _p$25 = (v_row) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "id");
            const v_order = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$13, "map", [_p$25]);
            const targets_6680 = _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(v_order, _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3add(v_index, v_direction))), _M0FP36vectie14moondesk_2dweb6bridge3get(v_order, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index))]);
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_order, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index), _M0FP36vectie14moondesk_2dweb6bridge3get(targets_6680, "0"));
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_order, _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3add(v_index, v_direction)), _M0FP36vectie14moondesk_2dweb6bridge3get(targets_6680, "1"));
            const _tmp$14 = v_request.val;
            const _p$26 = "reorder";
            const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "action", _1: _p$26 }, { _0: "order", _1: v_order }], 2));
            const _p$27 = "Queue reordered.";
            _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$14, [_tmp$15, _p$27]);
            return _M0FP36vectie14moondesk_2dweb6bridge7missing;
          };
          const v_move = _p$24;
          const _tmp$13 = v_button.val;
          const _p$25 = "Move up";
          const _p$26 = () => {
            const _p$27 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
            return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_move, [_p$27]);
          };
          const v_up = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$13, [_p$25, _p$26]);
          const _p$27 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_index, 0);
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_up, "disabled", _p$27);
          const _tmp$14 = v_button.val;
          const _p$28 = "Move down";
          const _p$29 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_move, [1]);
          const v_down = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$14, [_p$28, _p$29]);
          const _p$30 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "queue"), "length")) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
          const _p$31 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_index, _p$30);
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_down, "disabled", _p$31);
          const _tmp$15 = v_button.val;
          const _p$32 = "Send next";
          const _p$33 = () => {
            const _tmp$16 = v_request.val;
            const _p$34 = "reorder";
            const _tmp$17 = { _0: "action", _1: _p$34 };
            const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "id")]);
            const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
            const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "queue");
            const _p$35 = (v_row) => {
              const _p$36 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "id"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "id"));
              return _p$36;
            };
            const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$20, "filter", [_p$35]);
            const _p$36 = (v_row) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "id");
            const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$17, { _0: "order", _1: _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_tmp$18, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$19, "from", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$21, "map", [_p$36])])])) }], 2));
            const _p$37 = "This message will run next.";
            return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$16, [_tmp$22, _p$37]);
          };
          const v_next = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$15, [_p$32, _p$33]);
          const _p$34 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_index, 0);
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_next, "disabled", _p$34);
          const _tmp$16 = v_button.val;
          const _p$35 = "Guide now";
          const _p$36 = () => {
            const _tmp$17 = v_request.val;
            const _p$37 = "guide_now";
            const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "action", _1: _p$37 }, { _0: "target_command_id", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "id") }, { _0: "message", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_input, "value") }], 3));
            const _p$38 = "Guidance accepted for the running task; it will apply at its next safe point.";
            return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$17, [_tmp$18, _p$38]);
          };
          const v_guide = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$16, [_p$35, _p$36]);
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_guide, "disabled", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "image_count")]), () => {
            const _p$37 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "context"), "active_command_id"));
            return _p$37;
          }));
          let _tmp$17;
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "image_count"))) {
            const _p$37 = "Use Send next to keep image attachments in their own turn.";
            _tmp$17 = _p$37;
          } else {
            const _p$37 = "Turn this queued message into guidance for the running task.";
            _tmp$17 = _p$37;
          }
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_guide, "title", _tmp$17);
          const _tmp$18 = v_button.val;
          const _p$37 = "Remove";
          const _p$38 = () => {
            const _tmp$19 = v_request.val;
            const _p$39 = "remove";
            const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "action", _1: _p$39 }, { _0: "target_command_id", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "id") }], 2));
            const _p$40 = "Message removed from the queue.";
            return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$19, [_tmp$20, _p$40]);
          };
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_actions, "append", [v_next, v_guide, v_up, v_down, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$18, [_p$37, _p$38])]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_card, "append", [v_actions]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_queue.val, "append", [v_card]);
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        };
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "forEach", [_p$16]);
        const _tmp$9 = v_section.val;
        const _p$17 = "Working plan";
        const v_task = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [_p$17, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "plan")])]);
        const _tmp$10 = v_field.val;
        const _p$18 = "Working plan";
        const group_8028 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$10, [_p$18, _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "plan"), 5]);
        const v_plan_label = _M0FP36vectie14moondesk_2dweb6bridge3get(group_8028, "0");
        v_plan.val = _M0FP36vectie14moondesk_2dweb6bridge3get(group_8028, "1");
        const _tmp$11 = v_button.val;
        const _p$19 = "Save plan";
        const _p$20 = () => {
          const _tmp$12 = v_request.val;
          const _p$21 = "set_plan";
          const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "action", _1: _p$21 }, { _0: "plan", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_plan.val, "value") }], 2));
          const _p$22 = "Plan saved for the next agent turn.";
          return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$12, [_tmp$13, _p$22]);
        };
        const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$11, [_p$19, _p$20]);
        const _tmp$13 = v_button.val;
        const _p$21 = "Implement this plan";
        const _p$22 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
          const _tmp$14 = v_request.val;
          const _p$23 = "set_plan";
          const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "action", _1: _p$23 }, { _0: "plan", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_plan.val, "value") }], 2));
          const _p$24 = "Plan saved.";
          const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$14, [_tmp$15, _p$24]);
          let _tmp$16;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$16 = _ok._0;
          } else {
            return _bind$6;
          }
          const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$16, (_cont_param) => {
            let _err;
            _L: {
              const _bind$8 = _M0FP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js10initializeN16_2aasync__driverS892(new _M0DTP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js79_24vectie_2fmoondesk_2dweb_2fmooncode__task__controls__runtime__js_2einitializeL5StateS3498State__0(_cont_param, v_plan));
              let _tmp$17;
              if (_bind$8.$tag === 1) {
                const _ok = _bind$8;
                _tmp$17 = _ok._0;
              } else {
                const _err$2 = _bind$8;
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
          let _tmp$17;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$17 = _ok._0;
          } else {
            return _bind$7;
          }
          const _tmp$18 = _tmp$17;
          if (_tmp$18.$tag === 1) {
            const _Some = _tmp$18;
            const _payload = _Some._0;
            return _M0FP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js10initializeN16_2aasync__driverS892(new _M0DTP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js79_24vectie_2fmoondesk_2dweb_2fmooncode__task__controls__runtime__js_2einitializeL5StateS3498State__0(_payload, v_plan));
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        });
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_task, "append", [v_plan_label, _tmp$12, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$13, [_p$21, _p$22])]);
        const _tmp$14 = v_section.val;
        const _p$23 = "Try another approach";
        const v_branches = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$14, [_p$23]);
        const _tmp$15 = v_element.val;
        const _p$24 = "p";
        const _p$25 = "Branch from completed turns. This task keeps running.";
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_branches, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$15, [_p$24, _p$25])]);
        const _tmp$16 = v_field.val;
        const _p$26 = "New chat title";
        const _p$27 = "Another approach";
        const group_8711 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$16, [_p$26, _p$27, 1]);
        const v_title_label = _M0FP36vectie14moondesk_2dweb6bridge3get(group_8711, "0");
        v_title.val = _M0FP36vectie14moondesk_2dweb6bridge3get(group_8711, "1");
        const _tmp$17 = v_button.val;
        const _p$28 = "Fork conversation";
        const _p$29 = () => {
          const _tmp$18 = v_request.val;
          const _p$30 = "fork";
          return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$18, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "action", _1: _p$30 }, { _0: "title", _1: _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_title.val, "value"), "trim", []), () => {
            const _p$31 = "Another approach";
            return _p$31;
          }) }], 2))]);
        };
        const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$17, [_p$28, _p$29]);
        const _tmp$19 = v_button.val;
        const _p$30 = "Ask a side question";
        const _p$31 = () => {
          const _tmp$20 = v_request.val;
          const _p$32 = "fork";
          const _tmp$21 = { _0: "action", _1: _p$32 };
          const _p$33 = "Side question";
          return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$20, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$21, { _0: "title", _1: _p$33 }], 2))]);
        };
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_branches, "append", [v_title_label, _tmp$18, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$19, [_p$30, _p$31])]);
        const _tmp$20 = v_section.val;
        const _p$32 = "Create and edit images";
        const v_images = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$20, [_p$32]);
        const _tmp$21 = v_element.val;
        const _p$33 = "p";
        const _p$34 = "Requires a provider with Responses image generation. Images save to artifacts/images in this book.";
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_images, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$21, [_p$33, _p$34])]);
        const _tmp$22 = v_element.val;
        const _p$35 = "label";
        const _p$36 = "Image-capable model";
        const _p$37 = "mooncode-task-field";
        const v_image_model_label = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$22, [_p$35, _p$36, _p$37]);
        const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
        const _p$38 = "select";
        const v_image_model = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$23, "createElement", [_p$38]);
        const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
        const _p$39 = "[data-testid=\"mooncode-composer-controls\"]";
        const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$24, "querySelector", [_p$39]), "dataset"), "models");
        const _p$40 = "\n";
        const v_available_models = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge10method__if(_M0FP36vectie14moondesk_2dweb6bridge10method__if(_tmp$25, "split", [_p$40]), "filter", [_M0FP36vectie14moondesk_2dweb6bridge6global("Boolean")]), () => _M0FP36vectie14moondesk_2dweb6bridge4list([]));
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Set"), [_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "context"), "model")]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_available_models])])), "filter", [_M0FP36vectie14moondesk_2dweb6bridge6global("Boolean")])]));
        const _bind$7 = _bind$6.len;
        const _bind$8 = _bind$6.buf;
        let _tmp$26 = 0;
        while (true) {
          const _ = _tmp$26;
          if (_ < _bind$7) {
            const item_9516 = _bind$8[_];
            const _tmp$27 = v_element.val;
            const _p$41 = "option";
            const v_option = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$27, [_p$41, item_9516]);
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_option, "value", item_9516);
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_image_model, "append", [v_option]);
            _tmp$26 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _tmp$27 = v_drafts.val;
        const _p$41 = "Image-capable model";
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_image_model, "value", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$27, "get", [_p$41]), () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "context"), "model")), () => {
          const _p$42 = "";
          return _p$42;
        }));
        const _p$42 = "change";
        const _p$43 = () => {
          const _tmp$28 = v_drafts.val;
          const _p$44 = "Image-capable model";
          return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$28, "set", [_p$44, _M0FP36vectie14moondesk_2dweb6bridge3get(v_image_model, "value")]);
        };
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_image_model, "addEventListener", [_p$42, _p$43]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_image_model_label, "append", [v_image_model]);
        const _tmp$28 = v_field.val;
        const _p$44 = "Describe the image or the changes you want";
        const _p$45 = "";
        const group_9952 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$28, [_p$44, _p$45, 4]);
        const v_image_prompt_label = _M0FP36vectie14moondesk_2dweb6bridge3get(group_9952, "0");
        const v_image_prompt = _M0FP36vectie14moondesk_2dweb6bridge3get(group_9952, "1");
        const _tmp$29 = v_element.val;
        const _p$46 = "label";
        const _p$47 = "Reference images";
        const _p$48 = "mooncode-task-field";
        const v_upload_label = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$29, [_p$46, _p$47, _p$48]);
        const _tmp$30 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
        const _p$49 = "input";
        const v_upload = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$30, "createElement", [_p$49]);
        const _p$50 = "file";
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_upload, "type", _p$50);
        const _p$51 = "image/png,image/jpeg,image/webp";
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_upload, "accept", _p$51);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_upload, "multiple", true);
        const _p$52 = (v_file) => {
          const _tmp$31 = _M0FP36vectie14moondesk_2dweb6bridge6global("Promise");
          const _p$53 = (v_resolve, v_reject) => {
            const v_reader = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("FileReader"), []);
            const _p$54 = () => {
              const _tmp$32 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
              const _p$55 = "Could not read this image";
              return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reject, [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$32, [_p$55])]);
            };
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_reader, "onerror", _p$54);
            const _p$55 = () => {
              const _p$56 = "image";
              const _tmp$32 = { _0: "type", _1: _p$56 };
              const _tmp$33 = { _0: "media_type", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_file, "type") };
              const _tmp$34 = { _0: "name", _1: _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_file, "name"), () => {
                const _p$57 = "reference.png";
                return _p$57;
              }) };
              const _tmp$35 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_reader, "result")]);
              const _p$57 = ",";
              return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_resolve, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$32, _tmp$33, _tmp$34, { _0: "data_base64", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$35, "split", [_p$57]), _M0FP36vectie14moondesk_2dweb6bridge4text(1)) }], 4))]);
            };
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_reader, "onload", _p$55);
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_reader, "readAsDataURL", [v_file]);
            return _M0FP36vectie14moondesk_2dweb6bridge7missing;
          };
          return _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$31, [_p$53]);
        };
        const v_read_image = _p$52;
        const _p$53 = "change";
        const _p$54 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
          const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
            const _tmp$31 = _M0FP36vectie14moondesk_2dweb6bridge6global("Promise");
            const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_upload, "files")])])), "map", [v_read_image]);
            let _tmp$32;
            if (_bind$10.$tag === 1) {
              const _ok = _bind$10;
              _tmp$32 = _ok._0;
            } else {
              return _bind$10;
            }
            const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$31, "all", [_tmp$32]);
            let _tmp$33;
            if (_bind$11.$tag === 1) {
              const _ok = _bind$11;
              _tmp$33 = _ok._0;
            } else {
              return _bind$11;
            }
            const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$33, (_cont_param) => {
              let _err;
              _L: {
                const _bind$13 = _M0FP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js10initializeN16_2aasync__driverS894(new _M0DTP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js79_24vectie_2fmoondesk_2dweb_2fmooncode__task__controls__runtime__js_2einitializeL5StateS3688State__0(_cont_param, v_image_inputs, v_status));
                let _bind$14;
                if (_bind$13.$tag === 1) {
                  const _ok = _bind$13;
                  _bind$14 = _ok._0;
                } else {
                  const _err$2 = _bind$13;
                  _err = _err$2._0;
                  break _L;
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
              _err_cont$2(_err);
            }, _err_cont$2);
            let _tmp$34;
            if (_bind$12.$tag === 1) {
              const _ok = _bind$12;
              _tmp$34 = _ok._0;
            } else {
              return _bind$12;
            }
            const _tmp$35 = _tmp$34;
            if (_tmp$35.$tag === 1) {
              const _Some = _tmp$35;
              const _payload = _Some._0;
              return _M0FP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js10initializeN16_2aasync__driverS894(new _M0DTP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js79_24vectie_2fmoondesk_2dweb_2fmooncode__task__controls__runtime__js_2einitializeL5StateS3688State__0(_payload, v_image_inputs, v_status));
            } else {
              return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
            }
          }, (_cont_param) => {
            let _err;
            _L: {
              const _bind$10 = _M0FP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js10initializeN16_2aasync__driverS893(new _M0DTP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js79_24vectie_2fmoondesk_2dweb_2fmooncode__task__controls__runtime__js_2einitializeL5StateS3648State__0(_cont_param, v_status));
              let _tmp$31;
              if (_bind$10.$tag === 1) {
                const _ok = _bind$10;
                _tmp$31 = _ok._0;
              } else {
                const _err$2 = _bind$10;
                _err = _err$2._0;
                break _L;
              }
              const _tmp$32 = _tmp$31;
              if (_tmp$32.$tag === 1) {
                const _Some = _tmp$32;
                const _payload = _Some._0;
                _cont(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont(_err);
          }, _err_cont);
          let _bind$10;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _bind$10 = _ok._0;
          } else {
            return _bind$9;
          }
          if (_bind$10 === undefined) {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          } else {
            const _Some = _bind$10;
            const _payload = _Some;
            return _M0FP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js10initializeN16_2aasync__driverS893(new _M0DTP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js79_24vectie_2fmoondesk_2dweb_2fmooncode__task__controls__runtime__js_2einitializeL5StateS3648State__0(_payload, v_status));
          }
        });
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_upload, "addEventListener", [_p$53, _p$54]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_upload_label, "append", [v_upload]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_images, "append", [v_image_model_label, v_image_prompt_label, v_upload_label]);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_image_inputs.val, "length"))) {
          const _tmp$31 = v_element.val;
          const _p$55 = "small";
          const _tmp$32 = _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_image_inputs.val, "length"));
          const _tmp$33 = v_image_inputs.val;
          const _p$56 = (v_image) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_image, "name");
          const _tmp$34 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$33, "map", [_p$56]);
          const _p$57 = ", ";
          const _p$58 = `${_tmp$32} reference image(s): ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$34, "join", [_p$57]))}`;
          const _tmp$35 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$31, [_p$55, _p$58]);
          const _tmp$36 = v_button.val;
          const _p$59 = "Clear reference images";
          const _p$60 = () => {
            v_image_inputs.val = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
            v_image_inputs.val;
            _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_render.val, []);
            return _M0FP36vectie14moondesk_2dweb6bridge7missing;
          };
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_images, "append", [_tmp$35, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$36, [_p$59, _p$60])]);
        }
        const _tmp$31 = v_button.val;
        let _tmp$32;
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_image_inputs.val, "length"))) {
          const _p$55 = "Generate edited image";
          _tmp$32 = _p$55;
        } else {
          const _p$55 = "Generate image";
          _tmp$32 = _p$55;
        }
        const _tmp$33 = _tmp$32;
        const _p$55 = () => {
          const _tmp$34 = v_request.val;
          const _p$56 = "generate_image";
          const _tmp$35 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "action", _1: _p$56 }, { _0: "prompt", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_image_prompt, "value") }, { _0: "model", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_image_model, "value") }, { _0: "images", _1: v_image_inputs.val }], 4));
          const _p$57 = "Image generation started. You can keep working while it finishes.";
          return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$34, [_tmp$35, _p$57]);
        };
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_images, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$31, [_tmp$33, _p$55])]);
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "image_jobs"), () => _M0FP36vectie14moondesk_2dweb6bridge4list([])));
        const _bind$10 = _bind$9.len;
        const _bind$11 = _bind$9.buf;
        let _tmp$34 = 0;
        while (true) {
          const _ = _tmp$34;
          if (_ < _bind$10) {
            const item_11595 = _bind$11[_];
            const _tmp$35 = v_element.val;
            const _p$56 = "div";
            const _p$57 = "mooncode-task-image-job";
            const v_card = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$35, [_p$56, _M0FP36vectie14moondesk_2dweb6bridge11null__value, _p$57]);
            const _tmp$36 = v_element.val;
            const _p$58 = "strong";
            const _tmp$37 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$36, [_p$58, _M0FP36vectie14moondesk_2dweb6bridge3get(item_11595, "prompt")]);
            const _tmp$38 = v_state_label.val;
            const _tmp$39 = _M0FP36vectie14moondesk_2dweb6bridge3get(item_11595, "status");
            let _tmp$40;
            const _tmp$41 = _M0FP36vectie14moondesk_2dweb6bridge3get(item_11595, "status");
            const _p$59 = "running";
            const _p$60 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$41, _p$59);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$60)) {
              const _p$61 = "Creating image…";
              _tmp$40 = _p$61;
            } else {
              _tmp$40 = _M0FP36vectie14moondesk_2dweb6bridge3get(item_11595, "status");
            }
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_card, "append", [_tmp$37, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$38, [_tmp$39, _tmp$40])]);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(item_11595, "message"))) {
              const _tmp$42 = v_element.val;
              const _p$61 = "p";
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_card, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$42, [_p$61, _M0FP36vectie14moondesk_2dweb6bridge3get(item_11595, "message")])]);
            }
            const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(item_11595, "paths"), () => _M0FP36vectie14moondesk_2dweb6bridge4list([])));
            const _bind$13 = _bind$12.len;
            const _bind$14 = _bind$12.buf;
            let _tmp$42 = 0;
            while (true) {
              const _$2 = _tmp$42;
              if (_$2 < _bind$13) {
                const item_11914 = _bind$14[_$2];
                const _tmp$43 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
                const _p$61 = "img";
                const v_preview = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$43, "createElement", [_p$61]);
                _M0FP36vectie14moondesk_2dweb6bridge3put(v_preview, "alt", _M0FP36vectie14moondesk_2dweb6bridge3get(item_11595, "prompt"));
                const _p$62 = "lazy";
                _M0FP36vectie14moondesk_2dweb6bridge3put(v_preview, "loading", _p$62);
                const _tmp$44 = v_element.val;
                const _p$63 = "a";
                const _p$64 = "Download PNG";
                const v_download = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$44, [_p$63, _p$64]);
                const _p$65 = "/";
                _M0FP36vectie14moondesk_2dweb6bridge3put(v_download, "download", _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(item_11914, "split", [_p$65]), "pop", []));
                const _tmp$45 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_load_image.val, [item_11914]);
                const _p$66 = (v_image) => {
                  const _p$67 = `data:${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_image, "media_type"))};base64,${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_image, "data_base64"))}`;
                  const v_url = _p$67;
                  _M0FP36vectie14moondesk_2dweb6bridge3put(v_preview, "src", v_url);
                  _M0FP36vectie14moondesk_2dweb6bridge3put(v_download, "href", v_url);
                  return _M0FP36vectie14moondesk_2dweb6bridge7missing;
                };
                const _tmp$46 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$45, "then", [_p$66]);
                const _p$67 = (v_error) => {
                  _M0FP36vectie14moondesk_2dweb6bridge3put(v_preview, "alt", _M0FP36vectie14moondesk_2dweb6bridge3get(v_error, "message"));
                  return _M0FP36vectie14moondesk_2dweb6bridge7missing;
                };
                _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$46, "catch", [_p$67]);
                const _tmp$47 = v_button.val;
                const _p$68 = "Edit this image";
                const _p$69 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
                  const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
                    const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_load_image.val, [item_11914]);
                    let _tmp$48;
                    if (_bind$16.$tag === 1) {
                      const _ok = _bind$16;
                      _tmp$48 = _ok._0;
                    } else {
                      return _bind$16;
                    }
                    const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$48, (_cont_param) => {
                      let _err;
                      _L: {
                        const _bind$18 = _M0FP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js10initializeN16_2aasync__driverS896(new _M0DTP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js79_24vectie_2fmoondesk_2dweb_2fmooncode__task__controls__runtime__js_2einitializeL5StateS3998State__0(_cont_param, v_drafts, v_image_inputs, v_status, v_render, item_11914));
                        let _bind$19;
                        if (_bind$18.$tag === 1) {
                          const _ok = _bind$18;
                          _bind$19 = _ok._0;
                        } else {
                          const _err$2 = _bind$18;
                          _err = _err$2._0;
                          break _L;
                        }
                        if (_bind$19 === undefined) {
                          return;
                        } else {
                          const _Some = _bind$19;
                          const _payload = _Some;
                          _cont$2(_payload);
                          return;
                        }
                      }
                      _err_cont$2(_err);
                    }, _err_cont$2);
                    let _tmp$49;
                    if (_bind$17.$tag === 1) {
                      const _ok = _bind$17;
                      _tmp$49 = _ok._0;
                    } else {
                      return _bind$17;
                    }
                    const _tmp$50 = _tmp$49;
                    if (_tmp$50.$tag === 1) {
                      const _Some = _tmp$50;
                      const _payload = _Some._0;
                      return _M0FP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js10initializeN16_2aasync__driverS896(new _M0DTP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js79_24vectie_2fmoondesk_2dweb_2fmooncode__task__controls__runtime__js_2einitializeL5StateS3998State__0(_payload, v_drafts, v_image_inputs, v_status, v_render, item_11914));
                    } else {
                      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
                    }
                  }, (_cont_param) => {
                    let _err;
                    _L: {
                      const _bind$16 = _M0FP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js10initializeN16_2aasync__driverS895(new _M0DTP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js79_24vectie_2fmoondesk_2dweb_2fmooncode__task__controls__runtime__js_2einitializeL5StateS3958State__0(_cont_param, v_status));
                      let _tmp$48;
                      if (_bind$16.$tag === 1) {
                        const _ok = _bind$16;
                        _tmp$48 = _ok._0;
                      } else {
                        const _err$2 = _bind$16;
                        _err = _err$2._0;
                        break _L;
                      }
                      const _tmp$49 = _tmp$48;
                      if (_tmp$49.$tag === 1) {
                        const _Some = _tmp$49;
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
                    return _M0FP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js10initializeN16_2aasync__driverS895(new _M0DTP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js79_24vectie_2fmoondesk_2dweb_2fmooncode__task__controls__runtime__js_2einitializeL5StateS3958State__0(_payload, v_status));
                  }
                });
                const _tmp$48 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$47, [_p$68, _p$69]);
                const _tmp$49 = v_button.val;
                const _p$70 = "Use in task";
                const _p$71 = () => {
                  const _tmp$50 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
                  const _tmp$51 = _M0FP36vectie14moondesk_2dweb6bridge6global("CustomEvent");
                  const _p$72 = "moondesk:add-context";
                  const _p$73 = "image";
                  const _tmp$52 = { _0: "kind", _1: _p$73 };
                  const _tmp$53 = { _0: "label", _1: item_11914 };
                  const _tmp$54 = { _0: "path", _1: item_11914 };
                  const _p$74 = `Use the generated image at ${_M0FP36vectie14moondesk_2dweb6bridge4text(item_11914)}.`;
                  const _tmp$55 = { _0: "text", _1: _p$74 };
                  const _p$75 = "change";
                  return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$50, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$51, [_p$72, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "detail", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$52, _tmp$53, _tmp$54, _tmp$55, { _0: "action", _1: _p$75 }], 5)) }], 1))])]);
                };
                _M0FP36vectie14moondesk_2dweb6bridge4call(v_card, "append", [v_preview, v_download, _tmp$48, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$49, [_p$70, _p$71])]);
                _tmp$42 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_images, "append", [v_card]);
            _tmp$34 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        let v_team;
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "workers"), "length"))) {
          const _tmp$35 = v_section.val;
          const _p$56 = "Agent team";
          v_team = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$35, [_p$56, true]);
        } else {
          v_team = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
        }
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "workers"));
        const _bind$13 = _bind$12.len;
        const _bind$14 = _bind$12.buf;
        let _tmp$35 = 0;
        while (true) {
          const _ = _tmp$35;
          if (_ < _bind$13) {
            const item_13266 = _bind$14[_];
            const _tmp$36 = v_element.val;
            const _p$56 = "div";
            const _p$57 = "mooncode-task-queue-item";
            const v_card = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$36, [_p$56, _M0FP36vectie14moondesk_2dweb6bridge11null__value, _p$57]);
            const _tmp$37 = v_element.val;
            const _p$58 = "strong";
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_card, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$37, [_p$58, _M0FP36vectie14moondesk_2dweb6bridge3get(item_13266, "worker_id")]), _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_state_label.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(item_13266, "status")])]);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_13266, "result"), "answer"))) {
              const _tmp$38 = v_element.val;
              const _p$59 = "p";
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_card, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$38, [_p$59, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_13266, "result"), "answer")])]);
            }
            const _tmp$38 = v_icon_button.val;
            const _p$59 = "chat";
            const _p$60 = `Open ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_13266, "worker_id"))} chat`;
            const _p$61 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_open_session.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(item_13266, "child_session_id")]);
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_card, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$38, [_p$59, _p$60, _p$61])]);
            const _p$62 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(item_13266, "terminal"));
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$62)) {
              const _tmp$39 = v_field.val;
              const _p$63 = `Guide ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_13266, "worker_id"))}`;
              const _p$64 = "";
              const group_13706 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$39, [_p$63, _p$64, 2]);
              const v_guidance_label = _M0FP36vectie14moondesk_2dweb6bridge3get(group_13706, "0");
              const v_guidance = _M0FP36vectie14moondesk_2dweb6bridge3get(group_13706, "1");
              const _tmp$40 = v_button.val;
              const _p$65 = "Send guidance";
              const _p$66 = () => {
                const _tmp$41 = v_request.val;
                const _p$67 = "guide_worker";
                const _tmp$42 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "action", _1: _p$67 }, { _0: "worker_id", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(item_13266, "worker_id") }, { _0: "message", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_guidance, "value") }], 3));
                const _p$68 = "Guidance sent.";
                return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$41, [_tmp$42, _p$68]);
              };
              const _tmp$41 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$40, [_p$65, _p$66]);
              const _tmp$42 = v_icon_button.val;
              const _p$67 = "stop";
              const _p$68 = `Stop ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_13266, "worker_id"))}`;
              const _p$69 = () => {
                const _tmp$43 = v_request.val;
                const _p$70 = "stop_worker";
                const _tmp$44 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "action", _1: _p$70 }, { _0: "worker_id", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(item_13266, "worker_id") }], 2));
                const _p$71 = "Stop requested.";
                return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$43, [_tmp$44, _p$71]);
              };
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_card, "append", [v_guidance_label, _tmp$41, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$42, [_p$67, _p$68, _p$69])]);
            }
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_team, "append", [v_card]);
            _tmp$35 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _tmp$36 = v_section.val;
        const _p$56 = "Context and recap";
        v_context.val = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$36, [_p$56]);
        const _tmp$37 = v_context.val;
        const _tmp$38 = v_element.val;
        const _p$57 = "p";
        const _p$58 = `Book: ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "context"), "book_root"))}`;
        const _tmp$39 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$38, [_p$57, _p$58]);
        const _tmp$40 = v_element.val;
        const _p$59 = "p";
        const _p$60 = `Model: ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "context"), "model"), () => {
          const _p$61 = "Choose a model in the composer";
          return _p$61;
        }))}`;
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$37, "append", [_tmp$39, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$40, [_p$59, _p$60])]);
        const _tmp$41 = v_context.val;
        const _tmp$42 = v_element.val;
        const _p$61 = "p";
        const _p$62 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "context"), "message_count"))} messages in this chat`;
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$41, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$42, [_p$61, _p$62])]);
        const v_turns = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "context"), "conversation"), () => _M0FP36vectie14moondesk_2dweb6bridge4list([]));
        const _p$63 = (v_turn) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_turn, "usage");
        const _tmp$43 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_turns, "map", [_p$63]);
        const _p$64 = (v_usage) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_usage, "measured");
        v_measured.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$43, "filter", [_p$64]);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_measured.val, "length"))) {
          const _tmp$44 = v_context.val;
          const _tmp$45 = v_element.val;
          const _p$65 = "p";
          const _tmp$46 = v_measured.val;
          const _p$66 = (v_sum, v_usage) => _M0FP36vectie14moondesk_2dweb6bridge3add(v_sum, _M0FP36vectie14moondesk_2dweb6bridge3get(v_usage, "input_tokens"));
          const _tmp$47 = _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$46, "reduce", [_p$66, 0]), "toLocaleString", []));
          const _tmp$48 = v_measured.val;
          const _p$67 = (v_sum, v_usage) => _M0FP36vectie14moondesk_2dweb6bridge3add(v_sum, _M0FP36vectie14moondesk_2dweb6bridge3get(v_usage, "output_tokens"));
          const _p$68 = `Recorded usage: ${_tmp$47} input · ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$48, "reduce", [_p$67, 0]), "toLocaleString", []))} output tokens`;
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$44, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$45, [_p$65, _p$68])]);
        }
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_turns);
        const _bind$16 = _bind$15.len;
        const _bind$17 = _bind$15.buf;
        let _tmp$44 = 0;
        while (true) {
          const _ = _tmp$44;
          if (_ < _bind$16) {
            const item_14837 = _bind$17[_];
            const v_user = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
            const _tmp$45 = v_element.val;
            const _p$65 = "div";
            const _p$66 = "mooncode-task-recap";
            const v_row = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$45, [_p$65, _M0FP36vectie14moondesk_2dweb6bridge11null__value, _p$66]);
            v_user.val = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_14837, "user"), "content"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_14837, "user"), "message")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_14837, "user"), "text")), () => {
              const _p$67 = "";
              return _p$67;
            });
            const v_answer = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_14837, "assistant"), "content"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_14837, "assistant"), "message")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_14837, "assistant"), "text")), () => {
              const _p$67 = "";
              return _p$67;
            });
            const _tmp$46 = v_element.val;
            const _p$67 = "strong";
            let _tmp$47;
            const _p$68 = _M0FP36vectie14moondesk_2dweb6bridge4kind(v_user.val);
            const _p$69 = "string";
            const _p$70 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_p$68, _p$69);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$70)) {
              _tmp$47 = v_user.val;
            } else {
              const _p$71 = "Attached context";
              _tmp$47 = _p$71;
            }
            const _tmp$48 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$46, [_p$67, _tmp$47]);
            const _tmp$49 = v_element.val;
            const _p$71 = "p";
            let _tmp$50;
            const _p$72 = _M0FP36vectie14moondesk_2dweb6bridge4kind(v_answer);
            const _p$73 = "string";
            const _p$74 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_p$72, _p$73);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$74)) {
              _tmp$50 = v_answer;
            } else {
              const _p$75 = "";
              _tmp$50 = _p$75;
            }
            const _tmp$51 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$49, [_p$71, _tmp$50]);
            const _tmp$52 = v_state_label.val;
            const _tmp$53 = _M0FP36vectie14moondesk_2dweb6bridge3get(item_14837, "status");
            const _tmp$54 = _M0FP36vectie14moondesk_2dweb6bridge3get(item_14837, "status");
            const _p$75 = "small";
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_row, "append", [_tmp$48, _tmp$51, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$52, [_tmp$53, _tmp$54, _p$75])]);
            const _tmp$55 = v_button.val;
            const _p$76 = "Edit and retry from here";
            const _p$77 = () => {
              const _tmp$56 = v_request.val;
              const _p$78 = "fork";
              const _tmp$57 = { _0: "action", _1: _p$78 };
              const _tmp$58 = { _0: "before_command_id", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(item_14837, "command_id") };
              const _p$79 = "Revised approach";
              return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$56, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$57, _tmp$58, { _0: "title", _1: _p$79 }], 3))]);
            };
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_row, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$55, [_p$76, _p$77])]);
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_context.val, "append", [v_row]);
            _tmp$44 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _tmp$45 = v_field.val;
        const _p$65 = "Working recap";
        const group_15516 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$45, [_p$65, _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "recap"), () => {
          const _p$66 = "";
          return _p$66;
        }), 5]);
        const v_recap_label = _M0FP36vectie14moondesk_2dweb6bridge3get(group_15516, "0");
        v_recap.val = _M0FP36vectie14moondesk_2dweb6bridge3get(group_15516, "1");
        const _tmp$46 = v_context.val;
        const _tmp$47 = v_element.val;
        const _p$66 = "p";
        const _p$67 = "Future turns use this recap in place of earlier context. Your full history stays available.";
        const _tmp$48 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$47, [_p$66, _p$67]);
        const _tmp$49 = v_button.val;
        const _p$68 = "Use recap for future turns";
        const _p$69 = () => {
          const _tmp$50 = v_request.val;
          const _p$70 = "save_recap";
          const _tmp$51 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "action", _1: _p$70 }, { _0: "message", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_recap.val, "value") }], 2));
          const _p$71 = "Recap saved. Future turns keep the recap and newer messages.";
          return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$50, [_tmp$51, _p$71]);
        };
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$46, "append", [_tmp$48, v_recap_label, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$49, [_p$68, _p$69])]);
        const _tmp$50 = v_section.val;
        const _p$70 = "Personal preferences";
        const v_memory = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$50, [_p$70]);
        const _tmp$51 = v_element.val;
        const _p$71 = "p";
        const _p$72 = "Applies to coding chats across all books.";
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_memory, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$51, [_p$71, _p$72])]);
        const _tmp$52 = v_field.val;
        const _p$73 = "What should the agent remember about how you work?";
        const group_16034 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$52, [_p$73, _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "personal_memory"), () => {
          const _p$74 = "";
          return _p$74;
        }), 5]);
        const v_memory_label = _M0FP36vectie14moondesk_2dweb6bridge3get(group_16034, "0");
        const v_memory_input = _M0FP36vectie14moondesk_2dweb6bridge3get(group_16034, "1");
        const _tmp$53 = v_button.val;
        const _p$74 = "Save preferences";
        const _p$75 = () => {
          const _tmp$54 = v_request.val;
          const _p$76 = "save_memory";
          const _tmp$55 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "action", _1: _p$76 }, { _0: "memory", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_memory_input, "value") }], 2));
          const _p$77 = "Personal preferences saved.";
          return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$54, [_tmp$55, _p$77]);
        };
        const _tmp$54 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$53, [_p$74, _p$75]);
        const _tmp$55 = v_button.val;
        const _p$76 = "Clear preferences";
        const _p$77 = () => {
          const _tmp$56 = v_drafts.val;
          const _p$78 = "What should the agent remember about how you work?";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$56, "delete", [_p$78]);
          const _tmp$57 = v_request.val;
          const _p$79 = "save_memory";
          const _tmp$58 = { _0: "action", _1: _p$79 };
          const _p$80 = "";
          const _tmp$59 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$58, { _0: "memory", _1: _p$80 }], 2));
          const _p$81 = "Personal preferences cleared.";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$57, [_tmp$59, _p$81]);
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        };
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_memory, "append", [v_memory_label, _tmp$54, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$55, [_p$76, _p$77])]);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      v_render.val = _p$6;
      v_id.val = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "dataset"), "sessionId");
      const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_id.val);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$7, () => {
        const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(v_mounted.val, "get", [v_root]), v_id.val);
        return _p$8;
      }))) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_mounted.val, "set", [v_root, v_id.val]);
      v_state.val = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
      v_loading.val = false;
      v_drafts.val = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Map"), []);
      const v_sections = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Map"), []);
      v_revealed_questions.val = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Set"), []);
      v_image_inputs.val = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
      v_image_cache.val = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Map"), []);
      v_inspection_failed.val = false;
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$8 = "p";
      v_status.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "createElement", [_p$8]);
      const _tmp$3 = v_status.val;
      const _p$9 = "mooncode-task-feedback";
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "className", _p$9);
      const _tmp$4 = v_status.val;
      const _p$10 = "role";
      const _p$11 = "status";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "setAttribute", [_p$10, _p$11]);
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$12 = "div";
      v_content.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "createElement", [_p$12]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "replaceChildren", [v_status.val, v_content.val]);
      const _p$13 = (v_tag, v_text, v_class_name) => {
        const v_el = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "createElement", [v_tag]);
        const _p$14 = !_M0FP36vectie14moondesk_2dweb6bridge12loose__equal(v_text, _M0FP36vectie14moondesk_2dweb6bridge11null__value);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$14)) {
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_el, "textContent", v_text);
        }
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_class_name)) {
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_el, "className", v_class_name);
        }
        return v_el;
      };
      v_element.val = _p$13;
      const _p$14 = (v_text, v_action) => {
        const _tmp$6 = v_element.val;
        const _p$15 = "button";
        const v_el = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [_p$15, v_text]);
        const _p$16 = "button";
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_el, "type", _p$16);
        const _p$17 = "click";
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_el, "addEventListener", [_p$17, v_action]);
        return v_el;
      };
      v_button.val = _p$14;
      const _p$15 = (v_icon, v_label, v_action) => _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "setIconButton"), [_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_button.val, [v_label, v_action]), v_icon, v_label]);
      v_icon_button.val = _p$15;
      const _p$16 = (v_value, arg_1, arg_2) => {
        const v_label = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => v_value);
        const v_tag = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_2, () => {
          const _p$17 = "p";
          return _p$17;
        });
        const _tmp$6 = v_element.val;
        const _p$17 = "mooncode-task-status";
        const v_row = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [v_tag, _M0FP36vectie14moondesk_2dweb6bridge11null__value, _p$17]);
        const v_icon = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "statusIconName"), [v_value]);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_icon)) {
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_row, "innerHTML", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "iconMarkup"), [v_icon]));
        }
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
        let _tmp$8;
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_icon)) {
          const _p$18 = " ";
          _tmp$8 = _p$18;
        } else {
          const _p$18 = "";
          _tmp$8 = _p$18;
        }
        const _p$18 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_tmp$8)}${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge11alternative(v_label, () => {
          const _p$19 = "Status unavailable";
          return _p$19;
        }))}`;
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_row, "append", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "createTextNode", [_p$18])]);
        return v_row;
      };
      v_state_label.val = _p$16;
      const _p$17 = (v_label, arg_1, arg_2, arg_3) => {
        const v_value = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => {
          const _p$18 = "";
          return _p$18;
        });
        const v_rows = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_2, () => 3);
        const v_key = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_3, () => v_label);
        const _tmp$6 = v_element.val;
        const _p$18 = "label";
        const _p$19 = "mooncode-task-field";
        const v_wrap = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [_p$18, v_label, _p$19]);
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
        const _p$20 = "textarea";
        const v_input = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "createElement", [_p$20]);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_input, "value", _M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_drafts.val, "has", [v_key])) ? _M0FP36vectie14moondesk_2dweb6bridge4call(v_drafts.val, "get", [v_key]) : v_value);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_input, "rows", v_rows);
        const _p$21 = "input";
        const _p$22 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_drafts.val, "set", [v_key, _M0FP36vectie14moondesk_2dweb6bridge3get(v_input, "value")]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_input, "addEventListener", [_p$21, _p$22]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_wrap, "append", [v_input]);
        return _M0FP36vectie14moondesk_2dweb6bridge4list([v_wrap, v_input]);
      };
      v_field.val = _p$17;
      const _p$18 = (v_title, arg_1) => {
        const v_open = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => false);
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
        const _p$19 = "details";
        const v_details = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "createElement", [_p$19]);
        const _p$20 = " · ";
        const v_key = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_title, "split", [_p$20]), _M0FP36vectie14moondesk_2dweb6bridge4text(0));
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_details, "open", _M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_sections, "has", [v_key])) ? _M0FP36vectie14moondesk_2dweb6bridge4call(v_sections, "get", [v_key]) : v_open);
        const _p$21 = "toggle";
        const _p$22 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_sections, "set", [v_key, _M0FP36vectie14moondesk_2dweb6bridge3get(v_details, "open")]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_details, "addEventListener", [_p$21, _p$22]);
        const _tmp$7 = v_element.val;
        const _p$23 = "summary";
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_details, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [_p$23, v_title])]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_content.val, "append", [v_details]);
        return v_details;
      };
      v_section.val = _p$18;
      const _p$19 = (v_session_id, arg_1, arg_2) => {
        const v_draft = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => {
          const _p$20 = "";
          return _p$20;
        });
        const v_images = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_2, () => _M0FP36vectie14moondesk_2dweb6bridge4list([]));
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("window");
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6global("CustomEvent");
        const _p$20 = "moondesk:open-code-session";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$7, [_p$20, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "detail", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "sessionId", _1: v_session_id }, { _0: "draft", _1: v_draft }, { _0: "images", _1: v_images }], 3)) }], 1))])]);
      };
      v_open_session.val = _p$19;
      const _tmp$6 = v_request.val;
      const _p$20 = "inspect";
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "action", _1: _p$20 }], 1))]);
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6global("setInterval");
      const _p$21 = () => {
        const _p$22 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "isConnected"));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$22, () => {
          const _p$23 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "dataset"), "sessionId"), v_id.val);
          return _p$23;
        }))) {
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("clearInterval"), [v_refresh.val]);
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        }
        const _p$23 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_inspection_failed.val);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$23, () => {
          const _p$24 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "contains", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "activeElement")]));
          return _p$24;
        }), () => {
          const _p$24 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "hidden"));
          return _p$24;
        }))) {
          const _tmp$8 = v_request.val;
          const _p$24 = "inspect";
          const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "action", _1: _p$24 }], 1));
          const _p$25 = "";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$8, [_tmp$9, _p$25, true]);
        }
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      v_refresh.val = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [_p$21, 5000]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    v_mount.val = _p$3;
    v_mounted.val = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("WeakMap"), []);
    const _p$4 = () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$5 = "[data-mooncode-task-controls]";
      return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelectorAll", [_p$5]), "forEach", [v_mount.val]);
    };
    const v_scan = _p$4;
    const v_observer = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("MutationObserver"), [_M0FP36vectie14moondesk_2dweb20workspace__observers19outside__transcript(v_scan)]);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "body");
    const _tmp$3 = { _0: "childList", _1: true };
    const _tmp$4 = { _0: "subtree", _1: true };
    const _tmp$5 = { _0: "attributes", _1: true };
    const _p$5 = "data-session-id";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_observer, "observe", [_tmp$2, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, _tmp$5, { _0: "attributeFilter", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_p$5]) }], 4))]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_scan, []);
    const _p$6 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_observer, "disconnect", []);
    return _p$6;
  };
  v_install_moon_code_task_controls.val = _p$2;
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "installMoonCodeTaskControls", _1: v_install_moon_code_task_controls.val }], 1));
}

const deskModule = _M0FP36vectie14moondesk_2dweb37mooncode__task__controls__runtime__js10initialize({"iconMarkup": deskImport0["iconMarkup"], "statusIconName": deskImport0["statusIconName"], "setIconButton": deskImport0["setIconButton"]});
export const installMoonCodeTaskControls = deskModule["installMoonCodeTaskControls"];
