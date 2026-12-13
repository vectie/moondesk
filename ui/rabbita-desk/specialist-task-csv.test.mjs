// Generated from ui/desk-web/specialist_task_csv_test_mjs/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "node:test"
import * as deskImport1 from "node:assert/strict"
import * as deskImport2 from "node:fs"
import * as deskImport3 from "./specialist-task-csv.js"
import * as deskImport4 from "./specialist-builder.js"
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
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS2618State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS2618State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS2618State__1(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS2618State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS3008State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS3008State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS3008State__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS3008State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS3008State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS3008State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS3008State__3(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS3008State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS3748State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS3748State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS3749_2afor__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS3749_2afor__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS3748State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS3748State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS3748State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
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
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS3748State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS3748State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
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
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS3748State__4.prototype.$tag = 4;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS3748State__5(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS3748State__5.prototype.$tag = 5;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS4748State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS4748State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS4748State__1(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS4748State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS4748State__2(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS4748State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5228State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5228State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5228State__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5228State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5228State__2(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5228State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5228State__3(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5228State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5858State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5858State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5858State__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5858State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5858State__2(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5858State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5858State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5858State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5858State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5858State__4.prototype.$tag = 4;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5858State__5(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5858State__5.prototype.$tag = 5;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5859_2afor__6(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5859_2afor__6.prototype.$tag = 6;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5858State__7(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5858State__7.prototype.$tag = 7;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5858State__8(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5858State__8.prototype.$tag = 8;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS7378State__0(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS7378State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS7378State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS7378State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS7378State__2(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS7378State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS7928State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS7928State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS7929_2afor__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS7929_2afor__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS7928State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS7928State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS7928State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS7928State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS7928State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS7928State__4.prototype.$tag = 4;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS7928State__5(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS7928State__5.prototype.$tag = 5;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS8888State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS8888State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS8888State__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS8888State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS8888State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS8888State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS8888State__3(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS8888State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS9538State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS9538State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS9538State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS9538State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS9538State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS9538State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS10238State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS10238State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS10238State__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS10238State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS10558State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS10558State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS10558State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS10558State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS10898State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS10898State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS10898State__1(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS10898State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS10898State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS10898State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS10898State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS10898State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS10899_2afor__4(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS10899_2afor__4.prototype.$tag = 4;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS10898State__5(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS10898State__5.prototype.$tag = 5;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS10898State__6(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS10898State__6.prototype.$tag = 6;
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS12228State__0(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS12228State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS12228State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS12228State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS12228State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS12228State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS12228State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS12228State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS12228State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS12228State__4.prototype.$tag = 4;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS12228State__5(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS12228State__5.prototype.$tag = 5;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS13398State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS13398State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS13398State__1(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS13398State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS13398State__2(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS13398State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS13398State__3(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS13398State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14048State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14048State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14049_2afor__1(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14049_2afor__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14048State__2(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14048State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14048State__3(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14048State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14638State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14638State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14638State__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14638State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14639_2afor__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14639_2afor__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS146317_2acontinue_2f246(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS146317_2acontinue_2f246.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14638State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14638State__4.prototype.$tag = 4;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14638State__5(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14638State__5.prototype.$tag = 5;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14638State__6(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14638State__6.prototype.$tag = 6;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14638State__7(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14638State__7.prototype.$tag = 7;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14638State__8(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14638State__8.prototype.$tag = 8;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14638State__9(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14638State__9.prototype.$tag = 9;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS16228State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS16228State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS16228State__1(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS16228State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS16228State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS16228State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS16228State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS16228State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS16878State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS16878State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS16878State__1(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS16878State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS16878State__2(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS16878State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS16878State__3(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS16878State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS16878State__4(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS16878State__4.prototype.$tag = 4;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS17658State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS17658State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS17658State__1(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS17658State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS17658State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS17658State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS17658State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS17658State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS18348State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS18348State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS18348State__1(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS18348State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS18348State__2(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS18348State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS18348State__3(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS18348State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14478State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14478State__0.prototype.$tag = 0;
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
function _M0FP36vectie14moondesk_2dweb6bridge8or__else(item, f) {
  return _M0FP36vectie14moondesk_2dweb6bridge7present(item) ? item : f();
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
function _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS786(_state) {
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
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS786(new _M0DTP36vectie14moondesk_2dweb6bridge42_24vectie_2fmoondesk_2dweb_2fbridge_2ewaitL5StateS2008State__0(_cont_param));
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
    return _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS786(new _M0DTP36vectie14moondesk_2dweb6bridge42_24vectie_2fmoondesk_2dweb_2fbridge_2ewaitL5StateS2008State__0(_payload));
  } else {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  }
}
function _M0FP36vectie14moondesk_2dweb6bridge6reject(error) {
  return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Promise"), "reject", [error]);
}
function _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS805(_state) {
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
          const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS805(new _M0DTP36vectie14moondesk_2dweb6bridge45_24vectie_2fmoondesk_2dweb_2fbridge_2epromiseL5StateS21412_2atry_2f151(_cont_param));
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
    return _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS805(new _M0DTP36vectie14moondesk_2dweb6bridge45_24vectie_2fmoondesk_2dweb_2fbridge_2epromiseL5StateS21412_2atry_2f151(_err));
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
function _M0FP36vectie14moondesk_2dweb6bridge7resolve(item, _cont, _err_cont) {
  return _M0FP36vectie14moondesk_2dweb6bridge4wait(() => item, _cont, _err_cont);
}
function _M0FP36vectie14moondesk_2dweb6bridge8variadic(f) {
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Proxy");
  const _p$2 = (_discard_, _discard_$2, args) => _M0FP36vectie14moondesk_2dweb6bridge6invoke(f, [args]);
  return _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [f, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "apply", _1: _p$2 }], 1))]);
}
function _M0FP36vectie14moondesk_2dweb6bridge13checked__call(target, key, args) {
  return _M0FP36vectie14moondesk_2dweb6bridge7checked(() => _M0FP36vectie14moondesk_2dweb6bridge4call(target, key, args));
}
function _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(target, args) {
  return _M0FP36vectie14moondesk_2dweb6bridge7checked(() => _M0FP36vectie14moondesk_2dweb6bridge9construct(target, args));
}
function _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS847(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const _arg = _State_0._3;
      const v_c = _State_0._2;
      const bindings = _State_0._1;
      const _cont_param = _State_0._0;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg, "equal", [_cont_param, true]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _p$2 = "topic";
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "mapTaskCsv", [_p$2, 0]);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _p$3 = "audience";
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "mapTaskCsv", [_p$3, 1]);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "inspectTaskCsv", []);
      let _tmp$4;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$4 = _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "equal", [_tmp$4, true]);
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _ok._0;
      } else {
        return _bind$7;
      }
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "selectTaskCsvRow", [0]);
      let _tmp$6;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$6 = _ok._0;
      } else {
        return _bind$8;
      }
      const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "equal", [_tmp$6, true]);
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _ok._0;
      } else {
        return _bind$9;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(v_c));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._7;
      const _cont = _State_1._6;
      const v_c = _State_1._5;
      const v_source = _State_1._4;
      const v_csv_file = _State_1._3;
      const v_preset = _State_1._2;
      const bindings = _State_1._1;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "reopen", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_preset.val, "id")]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _arg = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_csv_file.val, [v_source]);
      let _tmp$3;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$3 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "importTaskCsv", [_tmp$3]);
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
          const _bind$7 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS847(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS2618State__0(_cont_param, bindings, v_c, _arg));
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
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS2618State__0(_payload, bindings, v_c, _arg);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS848(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _arg = _State_0._3;
        const v_c = _State_0._2;
        const bindings = _State_0._1;
        const _cont_param = _State_0._0;
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg, "equal", [_cont_param, false]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c, "state"), "status");
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$2 = "JSONL must be valid UTF-8";
        const _p$3 = "";
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "match", [_tmp$4, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$2, _p$3])]);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _arg$2 = _State_1._6;
        const _err_cont = _State_1._5;
        const _cont = _State_1._4;
        const v_c$2 = _State_1._3;
        const v_preset = _State_1._2;
        const bindings$2 = _State_1._1;
        const _cont_param$2 = _State_1._0;
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$2, "equal", [_cont_param$2, false]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$2, "state"), "csv"), _M0FP36vectie14moondesk_2dweb6bridge11null__value]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$2, "reopen", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_preset.val, "id")]);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _arg$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _p$4 = "invalid.jsonl";
        const _tmp$6 = { _0: "name", _1: _p$4 };
        const _tmp$7 = { _0: "size", _1: 1 };
        const _p$5 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
          const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Uint8Array"), [_M0FP36vectie14moondesk_2dweb6bridge4list([255])]);
          let _tmp$8;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _tmp$8 = _ok._0;
          } else {
            return _bind$8;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$8, "buffer")));
        });
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$2, "importTaskJsonl", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$6, _tmp$7, { _0: "arrayBuffer", _1: _p$5 }], 3))]);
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
            const _bind$10 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS848(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS3008State__0(_cont_param$3, bindings$2, v_c$2, _arg$3));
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
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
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
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS3008State__0(_payload, bindings$2, v_c$2, _arg$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _arg$4 = _State_2._9;
        const _err_cont$2 = _State_2._8;
        const _cont$2 = _State_2._7;
        const v_before = _State_2._6;
        const v_c$3 = _State_2._5;
        const v_h = _State_2._4;
        const v_deferred = _State_2._3;
        const v_preset$2 = _State_2._2;
        const bindings$3 = _State_2._1;
        const _cont_param$3 = _State_2._0;
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$4, "equal", [_cont_param$3, false]);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$3, "state"), "csv")]);
        let _tmp$12;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$12 = _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$11, "equal", [_tmp$12, v_before]);
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "dispatches"), "length"), 0]);
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_deferred, []);
        let v_wait;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          v_wait = _ok._0;
        } else {
          return _bind$14;
        }
        const _p$6 = "{\"topic\":\"fresh\",\"audience\":\"reader\"}";
        const v_source = _p$6;
        const _p$7 = "late.jsonl";
        const _tmp$13 = { _0: "name", _1: _p$7 };
        const _tmp$14 = { _0: "size", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_source, "length") };
        const _p$8 = () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_wait, "promise");
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$3, "importTaskJsonl", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$13, _tmp$14, { _0: "arrayBuffer", _1: _p$8 }], 3))]);
        let v_pending;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          v_pending = _ok._0;
        } else {
          return _bind$15;
        }
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$3, "newDraft", []);
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _ok._0;
        } else {
          return _bind$16;
        }
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_M0FP36vectie14moondesk_2dweb6bridge6global("TextEncoder"), []);
        let _tmp$15;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _tmp$15 = _ok._0;
        } else {
          return _bind$17;
        }
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$15, "encode", [v_source]);
        let _tmp$16;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$16 = _ok._0;
        } else {
          return _bind$18;
        }
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_wait, "resolve", [_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$16, "buffer")]);
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _ok._0;
        } else {
          return _bind$19;
        }
        const _arg$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(v_pending, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$21 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS848(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS3008State__1(_cont_param$4, bindings$3, v_preset$2, v_c$3, _cont$2, _err_cont$2, _arg$5));
            let _tmp$17;
            if (_bind$21.$tag === 1) {
              const _ok = _bind$21;
              _tmp$17 = _ok._0;
            } else {
              const _err$2 = _bind$21;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$18 = _tmp$17;
            if (_tmp$18.$tag === 1) {
              const _Some = _tmp$18;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$17;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _tmp$17 = _ok._0;
        } else {
          return _bind$20;
        }
        const _tmp$18 = _tmp$17;
        if (_tmp$18.$tag === 1) {
          const _Some = _tmp$18;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS3008State__1(_payload, bindings$3, v_preset$2, v_c$3, _cont$2, _err_cont$2, _arg$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._7;
        const _cont$3 = _State_3._6;
        const v_h$2 = _State_3._5;
        const v_deferred$2 = _State_3._4;
        const v_csv_file = _State_3._3;
        const v_preset$3 = _State_3._2;
        const bindings$4 = _State_3._1;
        const _cont_param$4 = _State_3._0;
        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$4, "state"), "csv")]);
        let v_before$2;
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          v_before$2 = _ok._0;
        } else {
          return _bind$21;
        }
        const _arg$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
        const _tmp$19 = v_csv_file.val;
        const _p$9 = "{\"topic\":12}";
        const _p$10 = "bad.jsonl";
        const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$19, [_p$9, _p$10]);
        let _tmp$20;
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _tmp$20 = _ok._0;
        } else {
          return _bind$22;
        }
        const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$4, "importTaskJsonl", [_tmp$20]);
        let _tmp$21;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _tmp$21 = _ok._0;
        } else {
          return _bind$23;
        }
        const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$21, (_cont_param$5) => {
          let _err;
          _L$2: {
            const _bind$25 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS848(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS3008State__2(_cont_param$5, bindings$4, v_preset$3, v_deferred$2, v_h$2, _cont_param$4, v_before$2, _cont$3, _err_cont$3, _arg$6));
            let _tmp$22;
            if (_bind$25.$tag === 1) {
              const _ok = _bind$25;
              _tmp$22 = _ok._0;
            } else {
              const _err$2 = _bind$25;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$23 = _tmp$22;
            if (_tmp$23.$tag === 1) {
              const _Some = _tmp$23;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$22;
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _tmp$22 = _ok._0;
        } else {
          return _bind$24;
        }
        const _tmp$23 = _tmp$22;
        if (_tmp$23.$tag === 1) {
          const _Some = _tmp$23;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS3008State__2(_payload, bindings$4, v_preset$3, v_deferred$2, v_h$2, _cont_param$4, v_before$2, _cont$3, _err_cont$3, _arg$6);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS849(_cont, _state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_raw = _State_0._4;
        const v_c = _State_0._3;
        const v_h = _State_0._2;
        const bindings = _State_0._1;
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "dispatches"), "length"), 2]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests");
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), "length")]);
        let _tmp$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$5 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$6 = _tmp$5;
        const _p$2 = "/api/desktop/agents";
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "fill", [_p$2]);
        let _tmp$7;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$7 = _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "deepEqual", [_tmp$4, _tmp$7]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "storage");
        const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "specialistStorageKeyFor");
        const _p$3 = "csv-library";
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$10, [_p$3]);
        let _tmp$11;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$11 = _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$9, "getItem", [_tmp$11]);
        let _tmp$12;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$12 = _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$8, "equal", [_tmp$12, v_raw]);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c, "state"), "created"), "revision"), 4]);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c, "state"), "taskValues"), _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0))]);
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$for_1 = _state$2;
        const _err_cont = _$42$for_1._9;
        const _bind$12 = _$42$for_1._8;
        const _bind$13 = _$42$for_1._7;
        const v_raw$2 = _$42$for_1._6;
        const v_c$2 = _$42$for_1._5;
        const v_h$2 = _$42$for_1._4;
        const v_preset = _$42$for_1._3;
        const v_agent = _$42$for_1._2;
        const bindings$2 = _$42$for_1._1;
        const _ = _$42$for_1._0;
        if (_ < _bind$13) {
          const item_6597 = _bind$12[_];
          const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
          const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$2, "selectTaskCsvRow", [item_6597]);
          let _tmp$14;
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            _tmp$14 = _ok._0;
          } else {
            return _bind$14;
          }
          const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$13, "equal", [_tmp$14, true]);
          if (_bind$15.$tag === 1) {
            const _ok = _bind$15;
            _ok._0;
          } else {
            return _bind$15;
          }
          const v_row = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$2, "state"), "csv"), "inspected"), _M0FP36vectie14moondesk_2dweb6bridge4text(item_6597));
          const _arg = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
          const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$2, "prepareTaskCsvRow", []);
          let _tmp$15;
          if (_bind$16.$tag === 1) {
            const _ok = _bind$16;
            _tmp$15 = _ok._0;
          } else {
            return _bind$16;
          }
          const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$15, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$18 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS849(_cont, new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS3748State__4(_cont_param, bindings$2, v_agent, v_preset, v_h$2, v_c$2, v_raw$2, v_row, _, _bind$13, _bind$12, _cont, _err_cont, _arg));
              let _tmp$16;
              if (_bind$18.$tag === 1) {
                const _ok = _bind$18;
                _tmp$16 = _ok._0;
              } else {
                const _err$2 = _bind$18;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$17 = _tmp$16;
              if (_tmp$17.$tag === 1) {
                const _Some = _tmp$17;
                const _payload = _Some._0;
                _cont(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont(_err);
          }, _err_cont);
          let _tmp$16;
          if (_bind$17.$tag === 1) {
            const _ok = _bind$17;
            _tmp$16 = _ok._0;
          } else {
            return _bind$17;
          }
          const _tmp$17 = _tmp$16;
          if (_tmp$17.$tag === 1) {
            const _Some = _tmp$17;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS3748State__4(_payload, bindings$2, v_agent, v_preset, v_h$2, v_c$2, v_raw$2, v_row, _, _bind$13, _bind$12, _cont, _err_cont, _arg);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS3748State__0(undefined, bindings$2, v_h$2, v_c$2, v_raw$2);
          continue _L;
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._10;
        const _bind$14 = _State_2._9;
        const _bind$15 = _State_2._8;
        const _$2 = _State_2._7;
        const v_raw$3 = _State_2._6;
        const v_c$3 = _State_2._5;
        const v_h$3 = _State_2._4;
        const v_preset$2 = _State_2._3;
        const v_agent$2 = _State_2._2;
        const bindings$3 = _State_2._1;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS3749_2afor__1(_$2 + 1 | 0, bindings$3, v_agent$2, v_preset$2, v_h$3, v_c$3, v_raw$3, _bind$15, _bind$14, _err_cont$2);
        continue _L;
      }
      case 3: {
        const _State_3 = _state$2;
        const _arg = _State_3._13;
        const _err_cont$3 = _State_3._12;
        const _cont$2 = _State_3._11;
        const _bind$16 = _State_3._10;
        const _bind$17 = _State_3._9;
        const _$3 = _State_3._8;
        const v_row = _State_3._7;
        const v_raw$4 = _State_3._6;
        const v_c$4 = _State_3._5;
        const v_h$4 = _State_3._4;
        const v_preset$3 = _State_3._3;
        const v_agent$3 = _State_3._2;
        const bindings$4 = _State_3._1;
        const _cont_param = _State_3._0;
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg, "equal", [_cont_param, false]);
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _ok._0;
        } else {
          return _bind$18;
        }
        const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h$4, "dispatches");
        const _p$4 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$13, "at", [_p$4]);
        let v_call;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          v_call = _ok._0;
        } else {
          return _bind$19;
        }
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_call, _M0FP36vectie14moondesk_2dweb6bridge4text(3))]);
        let v_binding;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          v_binding = _ok._0;
        } else {
          return _bind$20;
        }
        const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
        const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_call, _M0FP36vectie14moondesk_2dweb6bridge4text(0));
        const _p$5 = "prepare-specialist";
        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$14, "equal", [_tmp$15, _p$5]);
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _ok._0;
        } else {
          return _bind$21;
        }
        const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_call, _M0FP36vectie14moondesk_2dweb6bridge4text(1)), _M0FP36vectie14moondesk_2dweb6bridge3get(v_agent$3.val, "workspace_id")]);
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _ok._0;
        } else {
          return _bind$22;
        }
        const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_call, _M0FP36vectie14moondesk_2dweb6bridge4text(2)), _M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "brief")]);
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _ok._0;
        } else {
          return _bind$23;
        }
        const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
        const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_call, _M0FP36vectie14moondesk_2dweb6bridge4text(2));
        const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "specialistBrief"), [v_preset$3.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "task")]);
        let _tmp$18;
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _tmp$18 = _ok._0;
        } else {
          return _bind$24;
        }
        const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$16, "equal", [_tmp$17, _tmp$18]);
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _ok._0;
        } else {
          return _bind$25;
        }
        const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
        const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_binding, "knowledge_paths");
        const _p$6 = "raw/report.md";
        const _bind$26 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$19, "deepEqual", [_tmp$20, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$6])]);
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _ok._0;
        } else {
          return _bind$26;
        }
        const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
        const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_binding, "library_scope");
        const _p$7 = "csv-library";
        const _bind$27 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$21, "equal", [_tmp$22, _p$7]);
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          _ok._0;
        } else {
          return _bind$27;
        }
        const _p$8 = "specialist-prepared";
        const _bind$28 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "request_id", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_binding, "request_id") }], 1))]);
        let _tmp$23;
        if (_bind$28.$tag === 1) {
          const _ok = _bind$28;
          _tmp$23 = _ok._0;
        } else {
          return _bind$28;
        }
        const _bind$29 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$4, "receive", [_p$8, _tmp$23]);
        if (_bind$29.$tag === 1) {
          const _ok = _bind$29;
          _ok._0;
        } else {
          return _bind$29;
        }
        const _bind$30 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$4, "state"), "open"), false]);
        if (_bind$30.$tag === 1) {
          const _ok = _bind$30;
          _ok._0;
        } else {
          return _bind$30;
        }
        const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
        const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$4, "state"), "status");
        const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$9 = "Click Send";
        const _p$10 = "";
        const _bind$31 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$24, "match", [_tmp$25, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$26, [_p$9, _p$10])]);
        if (_bind$31.$tag === 1) {
          const _ok = _bind$31;
          _ok._0;
        } else {
          return _bind$31;
        }
        const _bind$32 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$4, "open", []);
        let _tmp$27;
        if (_bind$32.$tag === 1) {
          const _ok = _bind$32;
          _tmp$27 = _ok._0;
        } else {
          return _bind$32;
        }
        const _bind$33 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$27, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$34 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS849(_cont, new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS3748State__2(_cont_param$2, bindings$4, v_agent$3, v_preset$3, v_h$4, v_c$4, v_raw$4, _$3, _bind$17, _bind$16, _err_cont$3));
            let _tmp$28;
            if (_bind$34.$tag === 1) {
              const _ok = _bind$34;
              _tmp$28 = _ok._0;
            } else {
              const _err$2 = _bind$34;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$29 = _tmp$28;
            if (_tmp$29.$tag === 1) {
              const _Some = _tmp$29;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$28;
        if (_bind$33.$tag === 1) {
          const _ok = _bind$33;
          _tmp$28 = _ok._0;
        } else {
          return _bind$33;
        }
        const _tmp$29 = _tmp$28;
        if (_tmp$29.$tag === 1) {
          const _Some = _tmp$29;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS3748State__2(_payload, bindings$4, v_agent$3, v_preset$3, v_h$4, v_c$4, v_raw$4, _$3, _bind$17, _bind$16, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _arg$2 = _State_4._13;
        const _err_cont$4 = _State_4._12;
        const _cont$3 = _State_4._11;
        const _bind$34 = _State_4._10;
        const _bind$35 = _State_4._9;
        const _$4 = _State_4._8;
        const v_row$2 = _State_4._7;
        const v_raw$5 = _State_4._6;
        const v_c$5 = _State_4._5;
        const v_h$5 = _State_4._4;
        const v_preset$4 = _State_4._3;
        const v_agent$4 = _State_4._2;
        const bindings$5 = _State_4._1;
        const _cont_param$2 = _State_4._0;
        const _bind$36 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$2, "equal", [_cont_param$2, true]);
        if (_bind$36.$tag === 1) {
          const _ok = _bind$36;
          _ok._0;
        } else {
          return _bind$36;
        }
        const _arg$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert");
        const _bind$37 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$5, "prepareTaskCsvRow", []);
        let _tmp$30;
        if (_bind$37.$tag === 1) {
          const _ok = _bind$37;
          _tmp$30 = _ok._0;
        } else {
          return _bind$37;
        }
        const _bind$38 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$30, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$39 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS849(_cont, new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS3748State__3(_cont_param$3, bindings$5, v_agent$4, v_preset$4, v_h$5, v_c$5, v_raw$5, v_row$2, _$4, _bind$35, _bind$34, _cont$3, _err_cont$4, _arg$3));
            let _tmp$31;
            if (_bind$39.$tag === 1) {
              const _ok = _bind$39;
              _tmp$31 = _ok._0;
            } else {
              const _err$2 = _bind$39;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$32 = _tmp$31;
            if (_tmp$32.$tag === 1) {
              const _Some = _tmp$32;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$31;
        if (_bind$38.$tag === 1) {
          const _ok = _bind$38;
          _tmp$31 = _ok._0;
        } else {
          return _bind$38;
        }
        const _tmp$32 = _tmp$31;
        if (_tmp$32.$tag === 1) {
          const _Some = _tmp$32;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS3748State__3(_payload, bindings$5, v_agent$4, v_preset$4, v_h$5, v_c$5, v_raw$5, v_row$2, _$4, _bind$35, _bind$34, _cont$3, _err_cont$4, _arg$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._5;
        const v_h$6 = _State_5._4;
        const v_preset$5 = _State_5._3;
        const v_agent$5 = _State_5._2;
        const bindings$6 = _State_5._1;
        const _cont_param$3 = _State_5._0;
        const _tmp$33 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h$6, "storage");
        const _tmp$34 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$6, "specialistStorageKeyFor");
        const _p$11 = "csv-library";
        const _bind$39 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$34, [_p$11]);
        let _tmp$35;
        if (_bind$39.$tag === 1) {
          const _ok = _bind$39;
          _tmp$35 = _ok._0;
        } else {
          return _bind$39;
        }
        const _bind$40 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$33, "getItem", [_tmp$35]);
        let v_raw$6;
        if (_bind$40.$tag === 1) {
          const _ok = _bind$40;
          v_raw$6 = _ok._0;
        } else {
          return _bind$40;
        }
        const _bind$41 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$6, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$6, "dispatches"), "length"), 0]);
        if (_bind$41.$tag === 1) {
          const _ok = _bind$41;
          _ok._0;
        } else {
          return _bind$41;
        }
        const _bind$42 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$6, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$3, "state"), "csv"), "creator"), "revision"), 4]);
        if (_bind$42.$tag === 1) {
          const _ok = _bind$42;
          _ok._0;
        } else {
          return _bind$42;
        }
        const _bind$43 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([0, 1]));
        const _bind$44 = _bind$43.len;
        const _bind$45 = _bind$43.buf;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS3749_2afor__1(0, bindings$6, v_agent$5, v_preset$5, v_h$6, _cont_param$3, v_raw$6, _bind$44, _bind$45, _err_cont$5);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS850(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _arg = _State_0._4;
        const v_c = _State_0._3;
        const v_h = _State_0._2;
        const bindings = _State_0._1;
        const _cont_param = _State_0._0;
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg, "equal", [_cont_param, true]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "dispatches"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), _M0FP36vectie14moondesk_2dweb6bridge4text(2));
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$2 = "revision 8";
        const _p$3 = "";
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "match", [_tmp$4, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$2, _p$3])]);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "dispatches"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), _M0FP36vectie14moondesk_2dweb6bridge4text(2));
        const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$4 = "Variant source: Origin";
        const _p$5 = "";
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "match", [_tmp$7, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$8, [_p$4, _p$5])]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "dispatches"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), _M0FP36vectie14moondesk_2dweb6bridge4text(2));
        const _p$6 = "Stage 1: One";
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$10, "indexOf", [_p$6]);
        let _tmp$11;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$11 = _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$12 = _tmp$11;
        const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "dispatches"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), _M0FP36vectie14moondesk_2dweb6bridge4text(2));
        const _p$7 = "Stage 2: Two";
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$13, "indexOf", [_p$7]);
        let _tmp$14;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$14 = _ok._0;
        } else {
          return _bind$7;
        }
        const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_tmp$12, _tmp$14, "<");
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$9, "ok", [_p$8]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c, "state"), "csv"), "creator"), "composition"), "stages"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "source"), "revision"), 2]);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._5;
        const _cont = _State_1._4;
        const v_c$2 = _State_1._3;
        const v_h$2 = _State_1._2;
        const bindings$2 = _State_1._1;
        const _arg$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$2, "prepareTaskCsvRow", []);
        let _tmp$15;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$15 = _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$15, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$12 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS850(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS4748State__0(_cont_param$2, bindings$2, v_h$2, v_c$2, _arg$2));
            let _tmp$16;
            if (_bind$12.$tag === 1) {
              const _ok = _bind$12;
              _tmp$16 = _ok._0;
            } else {
              const _err$2 = _bind$12;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$17 = _tmp$16;
            if (_tmp$17.$tag === 1) {
              const _Some = _tmp$17;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$16;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$16 = _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$17 = _tmp$16;
        if (_tmp$17.$tag === 1) {
          const _Some = _tmp$17;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS4748State__0(_payload, bindings$2, v_h$2, v_c$2, _arg$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._6;
        const _cont$2 = _State_2._5;
        const v_h$3 = _State_2._4;
        const v_composed = _State_2._3;
        const v_copy = _State_2._2;
        const bindings$3 = _State_2._1;
        const _cont_param$2 = _State_2._0;
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$2, "close", []);
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_copy, [v_composed]);
        let v_newer;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          v_newer = _ok._0;
        } else {
          return _bind$13;
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_newer, "revision", 9);
        const _p$9 = "New purpose";
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_newer, "purpose", _p$9);
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_newer, "composition"), "stages"), "reverse", []);
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _ok._0;
        } else {
          return _bind$14;
        }
        const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h$3, "storage");
        const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "specialistStorageKeyFor");
        const _p$10 = "csv-library";
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$19, [_p$10]);
        let _tmp$20;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$20 = _ok._0;
        } else {
          return _bind$15;
        }
        const _tmp$21 = _tmp$20;
        const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
        const _p$11 = "moondesk.specialist-library.v1";
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$22, "stringify", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "contract", _1: _p$11 }, { _0: "records", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([v_newer]) }], 2))]);
        let _tmp$23;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$23 = _ok._0;
        } else {
          return _bind$16;
        }
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$18, "setItem", [_tmp$21, _tmp$23]);
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _ok._0;
        } else {
          return _bind$17;
        }
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$2, "open", []);
        let _tmp$24;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$24 = _ok._0;
        } else {
          return _bind$18;
        }
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$24, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$20 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS850(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS4748State__1(_cont_param$3, bindings$3, v_h$3, _cont_param$2, _cont$2, _err_cont$2));
            let _tmp$25;
            if (_bind$20.$tag === 1) {
              const _ok = _bind$20;
              _tmp$25 = _ok._0;
            } else {
              const _err$2 = _bind$20;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$26 = _tmp$25;
            if (_tmp$26.$tag === 1) {
              const _Some = _tmp$26;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$25;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _tmp$25 = _ok._0;
        } else {
          return _bind$19;
        }
        const _tmp$26 = _tmp$25;
        if (_tmp$26.$tag === 1) {
          const _Some = _tmp$26;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS4748State__1(_payload, bindings$3, v_h$3, _cont_param$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS851(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _arg = _State_0._3;
        const v_h = _State_0._2;
        const bindings = _State_0._1;
        const _cont_param = _State_0._0;
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg, "equal", [_cont_param, false]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "dispatches"), "length"), 0]);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _arg$2 = _State_1._6;
        const _err_cont = _State_1._5;
        const _cont = _State_1._4;
        const v_c = _State_1._3;
        const v_h$2 = _State_1._2;
        const bindings$2 = _State_1._1;
        const _cont_param$2 = _State_1._0;
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$2, "equal", [_cont_param$2, false]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "selectTaskCsvRow", [0]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c, "state"), "csv"), "inspected"), _M0FP36vectie14moondesk_2dweb6bridge4text(0));
        const _p$2 = "stale tampered preview";
        _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "brief", _p$2);
        const _arg$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "prepareTaskCsvRow", []);
        let _tmp$4;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$4 = _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$4, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$9 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS851(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5228State__0(_cont_param$3, bindings$2, v_h$2, _arg$3));
            let _tmp$5;
            if (_bind$9.$tag === 1) {
              const _ok = _bind$9;
              _tmp$5 = _ok._0;
            } else {
              const _err$2 = _bind$9;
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
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$5 = _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$6 = _tmp$5;
        if (_tmp$6.$tag === 1) {
          const _Some = _tmp$6;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5228State__0(_payload, bindings$2, v_h$2, _arg$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _arg$4 = _State_2._6;
        const _err_cont$2 = _State_2._5;
        const _cont$2 = _State_2._4;
        const v_c$2 = _State_2._3;
        const v_h$3 = _State_2._2;
        const bindings$3 = _State_2._1;
        const _cont_param$3 = _State_2._0;
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$4, "equal", [_cont_param$3, false]);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _p$3 = "audience";
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$2, "mapTaskCsv", [_p$3, 1]);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$2, "inspectTaskCsv", []);
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$2, "selectTaskCsvRow", [1]);
        let _tmp$8;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$8 = _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$7, "equal", [_tmp$8, false]);
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _ok._0;
        } else {
          return _bind$13;
        }
        const _arg$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$2, "prepareTaskCsvRow", []);
        let _tmp$9;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$9 = _ok._0;
        } else {
          return _bind$14;
        }
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$9, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$16 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS851(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5228State__1(_cont_param$4, bindings$3, v_h$3, v_c$2, _cont$2, _err_cont$2, _arg$5));
            let _tmp$10;
            if (_bind$16.$tag === 1) {
              const _ok = _bind$16;
              _tmp$10 = _ok._0;
            } else {
              const _err$2 = _bind$16;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$11 = _tmp$10;
            if (_tmp$11.$tag === 1) {
              const _Some = _tmp$11;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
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
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5228State__1(_payload, bindings$3, v_h$3, v_c$2, _cont$2, _err_cont$2, _arg$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._4;
        const _cont$3 = _State_3._3;
        const v_h$4 = _State_3._2;
        const bindings$4 = _State_3._1;
        const _cont_param$4 = _State_3._0;
        const _p$4 = "audience";
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$4, "mapTaskCsv", [_p$4, _M0FP36vectie14moondesk_2dweb6bridge11null__value]);
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _ok._0;
        } else {
          return _bind$16;
        }
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$4, "state"), "csv"), "selected"), _M0FP36vectie14moondesk_2dweb6bridge11null__value]);
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _ok._0;
        } else {
          return _bind$17;
        }
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$4, "state"), "csv"), "inspected"), "length"), 0]);
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _ok._0;
        } else {
          return _bind$18;
        }
        const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$4, "inspectTaskCsv", []);
        let _tmp$13;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _tmp$13 = _ok._0;
        } else {
          return _bind$19;
        }
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$12, "equal", [_tmp$13, false]);
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _ok._0;
        } else {
          return _bind$20;
        }
        const _arg$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$4, "prepareTaskCsvRow", []);
        let _tmp$14;
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _tmp$14 = _ok._0;
        } else {
          return _bind$21;
        }
        const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$14, (_cont_param$5) => {
          let _err;
          _L$2: {
            const _bind$23 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS851(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5228State__2(_cont_param$5, bindings$4, v_h$4, _cont_param$4, _cont$3, _err_cont$3, _arg$6));
            let _tmp$15;
            if (_bind$23.$tag === 1) {
              const _ok = _bind$23;
              _tmp$15 = _ok._0;
            } else {
              const _err$2 = _bind$23;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$16 = _tmp$15;
            if (_tmp$16.$tag === 1) {
              const _Some = _tmp$16;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$15;
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _tmp$15 = _ok._0;
        } else {
          return _bind$22;
        }
        const _tmp$16 = _tmp$15;
        if (_tmp$16.$tag === 1) {
          const _Some = _tmp$16;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5228State__2(_payload, bindings$4, v_h$4, _cont_param$4, _cont$3, _err_cont$3, _arg$6);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS852(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _arg = _State_0._1;
        const _cont_param = _State_0._0;
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg, "equal", [_cont_param, false]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._6;
        const _cont = _State_1._5;
        const v_no_form = _State_1._4;
        const v_csv_file = _State_1._3;
        const v_preset = _State_1._2;
        const bindings = _State_1._1;
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_no_form, "controller"), "reopen", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_preset.val, "id")]);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _arg$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_no_form, "controller");
        const _tmp$4 = v_csv_file.val;
        const _p$2 = "a\nx";
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$4, [_p$2]);
        let _tmp$5;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$5 = _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "importTaskCsv", [_tmp$5]);
        let _tmp$6;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$6 = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$6, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$8 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS852(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5858State__0(_cont_param$2, _arg$2));
            let _tmp$7;
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              _tmp$7 = _ok._0;
            } else {
              const _err$2 = _bind$8;
              _err = _err$2._0;
              break _L$2;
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
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$7 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$8 = _tmp$7;
        if (_tmp$8.$tag === 1) {
          const _Some = _tmp$8;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5858State__0(_payload, _arg$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _arg$3 = _State_2._7;
        const _err_cont$2 = _State_2._6;
        const _cont$2 = _State_2._5;
        const v_harness = _State_2._4;
        const v_csv_file$2 = _State_2._3;
        const v_preset$2 = _State_2._2;
        const bindings$2 = _State_2._1;
        const _cont_param$2 = _State_2._0;
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$3, "equal", [_cont_param$2, true]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$9 = v_harness.val;
        const object_10588 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_10588, v_preset$2.val]);
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_10588, "task_form", _M0FP36vectie14moondesk_2dweb6bridge7missing);
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$9, [_M0FP36vectie14moondesk_2dweb6bridge4list([object_10588])]);
        let v_no_form$2;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          v_no_form$2 = _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_no_form$2, "controller"), "open", []);
        let _tmp$10;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$10 = _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$10, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$12 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS852(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5858State__1(_cont_param$3, bindings$2, v_preset$2, v_csv_file$2, v_no_form$2, _cont$2, _err_cont$2));
            let _tmp$11;
            if (_bind$12.$tag === 1) {
              const _ok = _bind$12;
              _tmp$11 = _ok._0;
            } else {
              const _err$2 = _bind$12;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$12 = _tmp$11;
            if (_tmp$12.$tag === 1) {
              const _Some = _tmp$12;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$11;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$11 = _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$12 = _tmp$11;
        if (_tmp$12.$tag === 1) {
          const _Some = _tmp$12;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5858State__1(_payload, bindings$2, v_preset$2, v_csv_file$2, v_no_form$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _arg$4 = _State_3._8;
        const _err_cont$3 = _State_3._7;
        const _cont$3 = _State_3._6;
        const v_c = _State_3._5;
        const v_harness$2 = _State_3._4;
        const v_csv_file$3 = _State_3._3;
        const v_preset$3 = _State_3._2;
        const bindings$3 = _State_3._1;
        const _cont_param$3 = _State_3._0;
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$4, "equal", [_cont_param$3, false]);
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
        const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c, "state"), "status");
        const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$3 = "save this revision";
        const _p$4 = "";
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$13, "match", [_tmp$14, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$15, [_p$3, _p$4])]);
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "save", []);
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _ok._0;
        } else {
          return _bind$14;
        }
        const _arg$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
        const _tmp$16 = v_csv_file$3.val;
        const _p$5 = "a\nx";
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$16, [_p$5]);
        let _tmp$17;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$17 = _ok._0;
        } else {
          return _bind$15;
        }
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "importTaskCsv", [_tmp$17]);
        let _tmp$18;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$18 = _ok._0;
        } else {
          return _bind$16;
        }
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$18, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$18 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS852(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5858State__2(_cont_param$4, bindings$3, v_preset$3, v_csv_file$3, v_harness$2, _cont$3, _err_cont$3, _arg$5));
            let _tmp$19;
            if (_bind$18.$tag === 1) {
              const _ok = _bind$18;
              _tmp$19 = _ok._0;
            } else {
              const _err$2 = _bind$18;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$20 = _tmp$19;
            if (_tmp$20.$tag === 1) {
              const _Some = _tmp$20;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$19;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _tmp$19 = _ok._0;
        } else {
          return _bind$17;
        }
        const _tmp$20 = _tmp$19;
        if (_tmp$20.$tag === 1) {
          const _Some = _tmp$20;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5858State__2(_payload, bindings$3, v_preset$3, v_csv_file$3, v_harness$2, _cont$3, _err_cont$3, _arg$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _arg$6 = _State_4._8;
        const _err_cont$4 = _State_4._7;
        const _cont$4 = _State_4._6;
        const v_c$2 = _State_4._5;
        const v_harness$3 = _State_4._4;
        const v_csv_file$4 = _State_4._3;
        const v_preset$4 = _State_4._2;
        const bindings$4 = _State_4._1;
        const _cont_param$4 = _State_4._0;
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$6, "equal", [_cont_param$4, false]);
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _ok._0;
        } else {
          return _bind$18;
        }
        const _p$6 = "purpose";
        const _p$7 = "Edited";
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$2, "edit", [_p$6, _p$7]);
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _ok._0;
        } else {
          return _bind$19;
        }
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$2, "create", []);
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _ok._0;
        } else {
          return _bind$20;
        }
        const _arg$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
        const _tmp$21 = v_csv_file$4.val;
        const _p$8 = "a\nx";
        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$21, [_p$8]);
        let _tmp$22;
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _tmp$22 = _ok._0;
        } else {
          return _bind$21;
        }
        const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$2, "importTaskCsv", [_tmp$22]);
        let _tmp$23;
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _tmp$23 = _ok._0;
        } else {
          return _bind$22;
        }
        const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$23, (_cont_param$5) => {
          let _err;
          _L$2: {
            const _bind$24 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS852(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5858State__3(_cont_param$5, bindings$4, v_preset$4, v_csv_file$4, v_harness$3, v_c$2, _cont$4, _err_cont$4, _arg$7));
            let _tmp$24;
            if (_bind$24.$tag === 1) {
              const _ok = _bind$24;
              _tmp$24 = _ok._0;
            } else {
              const _err$2 = _bind$24;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$25 = _tmp$24;
            if (_tmp$25.$tag === 1) {
              const _Some = _tmp$25;
              const _payload = _Some._0;
              _cont$4(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$24;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _tmp$24 = _ok._0;
        } else {
          return _bind$23;
        }
        const _tmp$25 = _tmp$24;
        if (_tmp$25.$tag === 1) {
          const _Some = _tmp$25;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5858State__3(_payload, bindings$4, v_preset$4, v_csv_file$4, v_harness$3, v_c$2, _cont$4, _err_cont$4, _arg$7);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 5: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._7;
        const _cont$5 = _State_5._6;
        const v_c$3 = _State_5._5;
        const v_harness$4 = _State_5._4;
        const v_csv_file$5 = _State_5._3;
        const v_preset$5 = _State_5._2;
        const bindings$5 = _State_5._1;
        const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$3, "revise", []);
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _ok._0;
        } else {
          return _bind$24;
        }
        const _arg$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert");
        const _tmp$26 = v_csv_file$5.val;
        const _p$9 = "a\nx";
        const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$26, [_p$9]);
        let _tmp$27;
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _tmp$27 = _ok._0;
        } else {
          return _bind$25;
        }
        const _bind$26 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$3, "importTaskCsv", [_tmp$27]);
        let _tmp$28;
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _tmp$28 = _ok._0;
        } else {
          return _bind$26;
        }
        const _bind$27 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$28, (_cont_param$5) => {
          let _err;
          _L$2: {
            const _bind$28 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS852(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5858State__4(_cont_param$5, bindings$5, v_preset$5, v_csv_file$5, v_harness$4, v_c$3, _cont$5, _err_cont$5, _arg$8));
            let _tmp$29;
            if (_bind$28.$tag === 1) {
              const _ok = _bind$28;
              _tmp$29 = _ok._0;
            } else {
              const _err$2 = _bind$28;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$30 = _tmp$29;
            if (_tmp$30.$tag === 1) {
              const _Some = _tmp$30;
              const _payload = _Some._0;
              _cont$5(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$5(_err);
        }, _err_cont$5);
        let _tmp$29;
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          _tmp$29 = _ok._0;
        } else {
          return _bind$27;
        }
        const _tmp$30 = _tmp$29;
        if (_tmp$30.$tag === 1) {
          const _Some = _tmp$30;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5858State__4(_payload, bindings$5, v_preset$5, v_csv_file$5, v_harness$4, v_c$3, _cont$5, _err_cont$5, _arg$8);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 6: {
        const _$42$for_6 = _state$2;
        const _err_cont$6 = _$42$for_6._10;
        const _cont$6 = _$42$for_6._9;
        const _bind$28 = _$42$for_6._8;
        const _bind$29 = _$42$for_6._7;
        const v_prior = _$42$for_6._6;
        const v_c$4 = _$42$for_6._5;
        const v_harness$5 = _$42$for_6._4;
        const v_csv_file$6 = _$42$for_6._3;
        const v_preset$6 = _$42$for_6._2;
        const bindings$6 = _$42$for_6._1;
        const _ = _$42$for_6._0;
        if (_ < _bind$29) {
          const item_9893 = _bind$28[_];
          const _arg$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$6, "assert");
          const _bind$30 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$4, "importTaskCsv", [item_9893]);
          let _tmp$31;
          if (_bind$30.$tag === 1) {
            const _ok = _bind$30;
            _tmp$31 = _ok._0;
          } else {
            return _bind$30;
          }
          const _bind$31 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$31, (_cont_param$5) => {
            let _err;
            _L$2: {
              const _bind$32 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS852(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5858State__7(_cont_param$5, bindings$6, v_preset$6, v_csv_file$6, v_harness$5, v_c$4, v_prior, _, _bind$29, _bind$28, _cont$6, _err_cont$6, _arg$9));
              let _tmp$32;
              if (_bind$32.$tag === 1) {
                const _ok = _bind$32;
                _tmp$32 = _ok._0;
              } else {
                const _err$2 = _bind$32;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$33 = _tmp$32;
              if (_tmp$33.$tag === 1) {
                const _Some = _tmp$33;
                const _payload = _Some._0;
                _cont$6(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$6(_err);
          }, _err_cont$6);
          let _tmp$32;
          if (_bind$31.$tag === 1) {
            const _ok = _bind$31;
            _tmp$32 = _ok._0;
          } else {
            return _bind$31;
          }
          const _tmp$33 = _tmp$32;
          if (_tmp$33.$tag === 1) {
            const _Some = _tmp$33;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5858State__7(_payload, bindings$6, v_preset$6, v_csv_file$6, v_harness$5, v_c$4, v_prior, _, _bind$29, _bind$28, _cont$6, _err_cont$6, _arg$9);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5858State__5(undefined, bindings$6, v_preset$6, v_csv_file$6, v_harness$5, v_c$4, _cont$6, _err_cont$6);
          continue _L;
        }
      }
      case 7: {
        const _State_7 = _state$2;
        const _arg$9 = _State_7._12;
        const _err_cont$7 = _State_7._11;
        const _cont$7 = _State_7._10;
        const _bind$30 = _State_7._9;
        const _bind$31 = _State_7._8;
        const _$2 = _State_7._7;
        const v_prior$2 = _State_7._6;
        const v_c$5 = _State_7._5;
        const v_harness$6 = _State_7._4;
        const v_csv_file$7 = _State_7._3;
        const v_preset$7 = _State_7._2;
        const bindings$7 = _State_7._1;
        const _cont_param$5 = _State_7._0;
        const _bind$32 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$9, "equal", [_cont_param$5, false]);
        if (_bind$32.$tag === 1) {
          const _ok = _bind$32;
          _ok._0;
        } else {
          return _bind$32;
        }
        const _bind$33 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$7, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$5, "state"), "csv"), v_prior$2]);
        if (_bind$33.$tag === 1) {
          const _ok = _bind$33;
          _ok._0;
        } else {
          return _bind$33;
        }
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5859_2afor__6(_$2 + 1 | 0, bindings$7, v_preset$7, v_csv_file$7, v_harness$6, v_c$5, v_prior$2, _bind$31, _bind$30, _cont$7, _err_cont$7);
        continue _L;
      }
      default: {
        const _State_8 = _state$2;
        const _err_cont$8 = _State_8._7;
        const _cont$8 = _State_8._6;
        const v_copy = _State_8._5;
        const v_harness$7 = _State_8._4;
        const v_csv_file$8 = _State_8._3;
        const v_preset$8 = _State_8._2;
        const bindings$8 = _State_8._1;
        const _cont_param$6 = _State_8._0;
        const _bind$34 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_copy, [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$6, "state"), "csv")]);
        let v_prior$3;
        if (_bind$34.$tag === 1) {
          const _ok = _bind$34;
          v_prior$3 = _ok._0;
        } else {
          return _bind$34;
        }
        const _tmp$31 = v_csv_file$8.val;
        const _p$10 = "bad";
        const _bind$35 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$31, [_p$10]);
        let _tmp$32;
        if (_bind$35.$tag === 1) {
          const _ok = _bind$35;
          _tmp$32 = _ok._0;
        } else {
          return _bind$35;
        }
        const _tmp$33 = _tmp$32;
        const _tmp$34 = { _0: "size", _1: 4 };
        const _p$11 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$9, _err_cont$9) => {
          const _bind$36 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Uint8Array"), [_M0FP36vectie14moondesk_2dweb6bridge4list([97, 10, 192, 128])]);
          let _tmp$35;
          if (_bind$36.$tag === 1) {
            const _ok = _bind$36;
            _tmp$35 = _ok._0;
          } else {
            return _bind$36;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$35, "buffer")));
        });
        const _tmp$35 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$34, { _0: "arrayBuffer", _1: _p$11 }], 2));
        const _tmp$36 = { _0: "size", _1: _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$8, "taskCsvLimits"), "bytes"), 1) };
        const _p$12 = () => {
          const _tmp$37 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$13 = "must not read";
          return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$37, [_p$13]));
        };
        const _tmp$37 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$36, { _0: "arrayBuffer", _1: _p$12 }], 2));
        const _tmp$38 = { _0: "size", _1: 1 };
        const _p$13 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$9, _err_cont$9) => {
          const _tmp$39 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$14 = "Read failed";
          const _bind$36 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$39, [_p$14]);
          let _tmp$40;
          if (_bind$36.$tag === 1) {
            const _ok = _bind$36;
            _tmp$40 = _ok._0;
          } else {
            return _bind$36;
          }
          const _bind$37 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$40);
          let _tmp$41;
          if (_bind$37.$tag === 1) {
            const _ok = _bind$37;
            _tmp$41 = _ok._0;
          } else {
            return _bind$37;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$41));
        });
        const _bind$36 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$33, _tmp$35, _tmp$37, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$38, { _0: "arrayBuffer", _1: _p$13 }], 2))]));
        const _bind$37 = _bind$36.len;
        const _bind$38 = _bind$36.buf;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5859_2afor__6(0, bindings$8, v_preset$8, v_csv_file$8, v_harness$7, _cont_param$6, v_prior$3, _bind$37, _bind$38, _cont$8, _err_cont$8);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS853(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _arg = _State_0._5;
        const v_current = _State_0._4;
        const v_c = _State_0._3;
        const v_status = _State_0._2;
        const bindings = _State_0._1;
        const _cont_param = _State_0._0;
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg, "equal", [_cont_param, false]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c, "state"), "csv"), v_current]);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c, "state"), "status"), v_status.val]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c, "state"), "csvLoading"), false]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _arg$2 = _State_1._9;
        const _err_cont = _State_1._8;
        const _cont = _State_1._7;
        const v_pending = _State_1._6;
        const v_slow = _State_1._5;
        const v_c$2 = _State_1._4;
        const v_status$2 = _State_1._3;
        const v_copy = _State_1._2;
        const bindings$2 = _State_1._1;
        const _cont_param$2 = _State_1._0;
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$2, "equal", [_cont_param$2, true]);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_copy, [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$2, "state"), "csv")]);
        let v_current$2;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          v_current$2 = _ok._0;
        } else {
          return _bind$8;
        }
        v_status$2.val = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$2, "state"), "status");
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
        const _p$2 = "Old failure";
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [_p$2]);
        let _tmp$4;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$4 = _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_slow, "reject", [_tmp$4]);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _arg$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(v_pending, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$12 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS853(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS7378State__0(_cont_param$3, bindings$2, v_status$2, v_c$2, v_current$2, _arg$3));
            let _tmp$5;
            if (_bind$12.$tag === 1) {
              const _ok = _bind$12;
              _tmp$5 = _ok._0;
            } else {
              const _err$2 = _bind$12;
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
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$5 = _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$6 = _tmp$5;
        if (_tmp$6.$tag === 1) {
          const _Some = _tmp$6;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS7378State__0(_payload, bindings$2, v_status$2, v_c$2, v_current$2, _arg$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._7;
        const _cont$2 = _State_2._6;
        const v_status$3 = _State_2._5;
        const v_deferred = _State_2._4;
        const v_copy$2 = _State_2._3;
        const v_csv_file = _State_2._2;
        const bindings$3 = _State_2._1;
        const _cont_param$3 = _State_2._0;
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_deferred, []);
        let v_slow$2;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          v_slow$2 = _ok._0;
        } else {
          return _bind$12;
        }
        const _p$3 = "older.csv";
        const _tmp$7 = { _0: "name", _1: _p$3 };
        const _tmp$8 = { _0: "size", _1: 10 };
        const _p$4 = () => {
          const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_slow$2, "promise");
          const _p$5 = (v_value) => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("TextEncoder"), []), "encode", [v_value]), "buffer");
          return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "then", [_p$5]);
        };
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$3, "importTaskCsv", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, _tmp$8, { _0: "arrayBuffer", _1: _p$4 }], 3))]);
        let v_pending$2;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          v_pending$2 = _ok._0;
        } else {
          return _bind$13;
        }
        const _arg$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
        const _tmp$9 = v_csv_file.val;
        const _p$5 = "Subject,Reader\nNew,Owner";
        const _p$6 = "new.csv";
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$9, [_p$5, _p$6]);
        let _tmp$10;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$10 = _ok._0;
        } else {
          return _bind$14;
        }
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$3, "importTaskCsv", [_tmp$10]);
        let _tmp$11;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$11 = _ok._0;
        } else {
          return _bind$15;
        }
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$11, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$17 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS853(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS7378State__1(_cont_param$4, bindings$3, v_copy$2, v_status$3, _cont_param$3, v_slow$2, v_pending$2, _cont$2, _err_cont$2, _arg$4));
            let _tmp$12;
            if (_bind$17.$tag === 1) {
              const _ok = _bind$17;
              _tmp$12 = _ok._0;
            } else {
              const _err$2 = _bind$17;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$13 = _tmp$12;
            if (_tmp$13.$tag === 1) {
              const _Some = _tmp$13;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$12;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$12 = _ok._0;
        } else {
          return _bind$16;
        }
        const _tmp$13 = _tmp$12;
        if (_tmp$13.$tag === 1) {
          const _Some = _tmp$13;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS7378State__1(_payload, bindings$3, v_copy$2, v_status$3, _cont_param$3, v_slow$2, v_pending$2, _cont$2, _err_cont$2, _arg$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS854(_cont, _state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$for_1 = _state$2;
        const _err_cont = _$42$for_1._9;
        const _bind$3 = _$42$for_1._8;
        const _bind$4 = _$42$for_1._7;
        const v_deferred = _$42$for_1._6;
        const v_copy = _$42$for_1._5;
        const v_imported = _$42$for_1._4;
        const v_harness = _$42$for_1._3;
        const v_preset = _$42$for_1._2;
        const bindings = _$42$for_1._1;
        const _ = _$42$for_1._0;
        if (_ < _bind$4) {
          const item_11571 = _bind$3[_];
          const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_harness.val, []);
          let v_h;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            v_h = _ok._0;
          } else {
            return _bind$5;
          }
          const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_imported.val, [v_h]);
          let _tmp$3;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$3 = _ok._0;
          } else {
            return _bind$6;
          }
          const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$3, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$8 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS854(_cont, new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS7928State__5(_cont_param, bindings, v_preset, v_harness, v_imported, v_copy, v_deferred, item_11571, _, _bind$4, _bind$3, _cont, _err_cont));
              let _tmp$4;
              if (_bind$8.$tag === 1) {
                const _ok = _bind$8;
                _tmp$4 = _ok._0;
              } else {
                const _err$2 = _bind$8;
                _err = _err$2._0;
                break _L$2;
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
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$4 = _ok._0;
          } else {
            return _bind$7;
          }
          const _tmp$5 = _tmp$4;
          if (_tmp$5.$tag === 1) {
            const _Some = _tmp$5;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS7928State__5(_payload, bindings, v_preset, v_harness, v_imported, v_copy, v_deferred, item_11571, _, _bind$4, _bind$3, _cont, _err_cont);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS7928State__0(undefined);
          continue _L;
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._10;
        const _bind$5 = _State_2._9;
        const _bind$6 = _State_2._8;
        const _$2 = _State_2._7;
        const v_deferred$2 = _State_2._6;
        const v_copy$2 = _State_2._5;
        const v_imported$2 = _State_2._4;
        const v_harness$2 = _State_2._3;
        const v_preset$2 = _State_2._2;
        const bindings$2 = _State_2._1;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS7929_2afor__1(_$2 + 1 | 0, bindings$2, v_preset$2, v_harness$2, v_imported$2, v_copy$2, v_deferred$2, _bind$6, _bind$5, _err_cont$2);
        continue _L;
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._12;
        const _bind$7 = _State_3._11;
        const _bind$8 = _State_3._10;
        const _$3 = _State_3._9;
        const v_before = _State_3._8;
        const v_c = _State_3._7;
        const v_deferred$3 = _State_3._6;
        const v_copy$3 = _State_3._5;
        const v_imported$3 = _State_3._4;
        const v_harness$3 = _State_3._3;
        const v_preset$3 = _State_3._2;
        const bindings$3 = _State_3._1;
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c, "state"), "csv"), v_before]);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS7928State__2(undefined, bindings$3, v_preset$3, v_harness$3, v_imported$3, v_copy$3, v_deferred$3, _$3, _bind$8, _bind$7, _err_cont$3);
        continue _L;
      }
      case 4: {
        const _State_4 = _state$2;
        const _arg = _State_4._15;
        const _err_cont$4 = _State_4._14;
        const _cont$2 = _State_4._13;
        const _bind$10 = _State_4._12;
        const _bind$11 = _State_4._11;
        const _$4 = _State_4._10;
        const v_before$2 = _State_4._9;
        const v_c$2 = _State_4._8;
        const v_action = _State_4._7;
        const v_deferred$4 = _State_4._6;
        const v_copy$4 = _State_4._5;
        const v_imported$4 = _State_4._4;
        const v_harness$4 = _State_4._3;
        const v_preset$4 = _State_4._2;
        const bindings$4 = _State_4._1;
        const _cont_param = _State_4._0;
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg, "equal", [_cont_param, false]);
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$2, "state"), "csvLoading"), false]);
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _ok._0;
        } else {
          return _bind$13;
        }
        const _p$2 = "close";
        const _p$3 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_action, _p$2);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$3)) {
          const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$2, "state"), "csv"), v_before$2]);
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            _ok._0;
          } else {
            return _bind$14;
          }
          const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$2, "open", []);
          let _tmp$3;
          if (_bind$15.$tag === 1) {
            const _ok = _bind$15;
            _tmp$3 = _ok._0;
          } else {
            return _bind$15;
          }
          const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$3, (_cont_param$2) => {
            let _err;
            _L$2: {
              const _bind$17 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS854(_cont, new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS7928State__3(_cont_param$2, bindings$4, v_preset$4, v_harness$4, v_imported$4, v_copy$4, v_deferred$4, v_c$2, v_before$2, _$4, _bind$11, _bind$10, _err_cont$4));
              let _tmp$4;
              if (_bind$17.$tag === 1) {
                const _ok = _bind$17;
                _tmp$4 = _ok._0;
              } else {
                const _err$2 = _bind$17;
                _err = _err$2._0;
                break _L$2;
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
            _err_cont$4(_err);
          }, _err_cont$4);
          let _tmp$4;
          if (_bind$16.$tag === 1) {
            const _ok = _bind$16;
            _tmp$4 = _ok._0;
          } else {
            return _bind$16;
          }
          const _tmp$5 = _tmp$4;
          if (_tmp$5.$tag === 1) {
            const _Some = _tmp$5;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS7928State__3(_payload, bindings$4, v_preset$4, v_harness$4, v_imported$4, v_copy$4, v_deferred$4, v_c$2, v_before$2, _$4, _bind$11, _bind$10, _err_cont$4);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$2, "state"), "csv"), _M0FP36vectie14moondesk_2dweb6bridge11null__value]);
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            _ok._0;
          } else {
            return _bind$14;
          }
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS7928State__2(undefined, bindings$4, v_preset$4, v_harness$4, v_imported$4, v_copy$4, v_deferred$4, _$4, _bind$11, _bind$10, _err_cont$4);
          continue _L;
        }
      }
      default: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._12;
        const _cont$3 = _State_5._11;
        const _bind$14 = _State_5._10;
        const _bind$15 = _State_5._9;
        const _$5 = _State_5._8;
        const v_action$2 = _State_5._7;
        const v_deferred$5 = _State_5._6;
        const v_copy$5 = _State_5._5;
        const v_imported$5 = _State_5._4;
        const v_harness$5 = _State_5._3;
        const v_preset$5 = _State_5._2;
        const bindings$5 = _State_5._1;
        const _cont_param$2 = _State_5._0;
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_copy$5, [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$2, "state"), "csv")]);
        let v_before$3;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          v_before$3 = _ok._0;
        } else {
          return _bind$16;
        }
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_deferred$5, []);
        let v_slow;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          v_slow = _ok._0;
        } else {
          return _bind$17;
        }
        const _p$4 = "late.csv";
        const _tmp$3 = { _0: "name", _1: _p$4 };
        const _tmp$4 = { _0: "size", _1: 10 };
        const _p$5 = () => {
          const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_slow, "promise");
          const _p$6 = (v_value) => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("TextEncoder"), []), "encode", [v_value]), "buffer");
          return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "then", [_p$6]);
        };
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$2, "importTaskCsv", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, { _0: "arrayBuffer", _1: _p$5 }], 3))]);
        let v_pending;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          v_pending = _ok._0;
        } else {
          return _bind$18;
        }
        const _p$6 = "reopen";
        const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_action$2, _p$6);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$7)) {
          const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$2, "reopen", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_preset$5.val, "id")]);
          if (_bind$19.$tag === 1) {
            const _ok = _bind$19;
            _ok._0;
          } else {
            return _bind$19;
          }
        } else {
          const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$2, _M0FP36vectie14moondesk_2dweb6bridge4text(v_action$2), []);
          if (_bind$19.$tag === 1) {
            const _ok = _bind$19;
            _ok._0;
          } else {
            return _bind$19;
          }
        }
        const _p$8 = "Subject,Reader\nLate,Owner";
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_slow, "resolve", [_p$8]);
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _ok._0;
        } else {
          return _bind$19;
        }
        const _arg$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert");
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(v_pending, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$21 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS854(_cont, new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS7928State__4(_cont_param$3, bindings$5, v_preset$5, v_harness$5, v_imported$5, v_copy$5, v_deferred$5, v_action$2, _cont_param$2, v_before$3, _$5, _bind$15, _bind$14, _cont$3, _err_cont$5, _arg$2));
            let _tmp$5;
            if (_bind$21.$tag === 1) {
              const _ok = _bind$21;
              _tmp$5 = _ok._0;
            } else {
              const _err$2 = _bind$21;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$6 = _tmp$5;
            if (_tmp$6.$tag === 1) {
              const _Some = _tmp$6;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$5(_err);
        }, _err_cont$5);
        let _tmp$5;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _tmp$5 = _ok._0;
        } else {
          return _bind$20;
        }
        const _tmp$6 = _tmp$5;
        if (_tmp$6.$tag === 1) {
          const _Some = _tmp$6;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS7928State__4(_payload, bindings$5, v_preset$5, v_harness$5, v_imported$5, v_copy$5, v_deferred$5, v_action$2, _cont_param$2, v_before$3, _$5, _bind$15, _bind$14, _cont$3, _err_cont$5, _arg$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS855(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _arg = _State_0._1;
        const _cont_param = _State_0._0;
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg, "equal", [_cont_param, true]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _arg$2 = _State_1._6;
        const _err_cont = _State_1._5;
        const _cont = _State_1._4;
        const v_c = _State_1._3;
        const v_h = _State_1._2;
        const bindings = _State_1._1;
        const _cont_param$2 = _State_1._0;
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$2, "equal", [_cont_param$2, true]);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "dispatches"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), _M0FP36vectie14moondesk_2dweb6bridge4text(3))]);
        let v_binding;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          v_binding = _ok._0;
        } else {
          return _bind$5;
        }
        const _p$2 = "specialist-error";
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
        const _p$3 = "unrelated";
        const _tmp$4 = { _0: "request_id", _1: _p$3 };
        const _p$4 = "Wrong request";
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "stringify", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, { _0: "message", _1: _p$4 }], 2))]);
        let _tmp$5;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$5 = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "receive", [_p$2, _tmp$5]);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c, "state"), "preparing"), true]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _p$5 = "specialist-error";
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
        const _tmp$7 = { _0: "request_id", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_binding, "request_id") };
        const _p$6 = "Send or clear your current chat draft before preparing this example.";
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "stringify", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, { _0: "message", _1: _p$6 }], 2))]);
        let _tmp$8;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$8 = _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "receive", [_p$5, _tmp$8]);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c, "state"), "status");
        const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$7 = "current chat draft";
        const _p$8 = "";
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$9, "match", [_tmp$10, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$11, [_p$7, _p$8])]);
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c, "state"), "csv"), "selected"), 0]);
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        const _arg$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "prepareTaskCsvRow", []);
        let _tmp$12;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$12 = _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$12, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$15 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS855(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS8888State__0(_cont_param$3, _arg$3));
            let _tmp$13;
            if (_bind$15.$tag === 1) {
              const _ok = _bind$15;
              _tmp$13 = _ok._0;
            } else {
              const _err$2 = _bind$15;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$14 = _tmp$13;
            if (_tmp$14.$tag === 1) {
              const _Some = _tmp$14;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$13;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$13 = _ok._0;
        } else {
          return _bind$14;
        }
        const _tmp$14 = _tmp$13;
        if (_tmp$14.$tag === 1) {
          const _Some = _tmp$14;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS8888State__0(_payload, _arg$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _arg$4 = _State_2._8;
        const _err_cont$2 = _State_2._7;
        const _cont$2 = _State_2._6;
        const v_c$2 = _State_2._5;
        const v_h$2 = _State_2._4;
        const v_brief = _State_2._3;
        const v_agent = _State_2._2;
        const bindings$2 = _State_2._1;
        const _cont_param$3 = _State_2._0;
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$4, "equal", [_cont_param$3, false]);
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _ok._0;
        } else {
          return _bind$15;
        }
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$2, "dispatches"), "length"), 0]);
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _ok._0;
        } else {
          return _bind$16;
        }
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$2, "state"), "csv"), "inspected"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "brief"), v_brief.val]);
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _ok._0;
        } else {
          return _bind$17;
        }
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h$2, "setAgents", [_M0FP36vectie14moondesk_2dweb6bridge4list([v_agent.val])]);
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _ok._0;
        } else {
          return _bind$18;
        }
        const _arg$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$2, "prepareTaskCsvRow", []);
        let _tmp$15;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _tmp$15 = _ok._0;
        } else {
          return _bind$19;
        }
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$15, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$21 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS855(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS8888State__1(_cont_param$4, bindings$2, v_h$2, v_c$2, _cont$2, _err_cont$2, _arg$5));
            let _tmp$16;
            if (_bind$21.$tag === 1) {
              const _ok = _bind$21;
              _tmp$16 = _ok._0;
            } else {
              const _err$2 = _bind$21;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$17 = _tmp$16;
            if (_tmp$17.$tag === 1) {
              const _Some = _tmp$17;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$16;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _tmp$16 = _ok._0;
        } else {
          return _bind$20;
        }
        const _tmp$17 = _tmp$16;
        if (_tmp$17.$tag === 1) {
          const _Some = _tmp$17;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS8888State__1(_payload, bindings$2, v_h$2, v_c$2, _cont$2, _err_cont$2, _arg$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._6;
        const _cont$3 = _State_3._5;
        const v_h$3 = _State_3._4;
        const v_brief$2 = _State_3._3;
        const v_agent$2 = _State_3._2;
        const bindings$3 = _State_3._1;
        const _cont_param$4 = _State_3._0;
        v_brief$2.val = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$4, "state"), "csv"), "inspected"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "brief");
        const object_12486 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_12486, v_agent$2.val]);
        const _p$9 = "2.0.0";
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_12486, "version", _p$9);
        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h$3, "setAgents", [_M0FP36vectie14moondesk_2dweb6bridge4list([object_12486])]);
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _ok._0;
        } else {
          return _bind$21;
        }
        const _arg$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
        const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$4, "prepareTaskCsvRow", []);
        let _tmp$18;
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _tmp$18 = _ok._0;
        } else {
          return _bind$22;
        }
        const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$18, (_cont_param$5) => {
          let _err;
          _L$2: {
            const _bind$24 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS855(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS8888State__2(_cont_param$5, bindings$3, v_agent$2, v_brief$2, v_h$3, _cont_param$4, _cont$3, _err_cont$3, _arg$6));
            let _tmp$19;
            if (_bind$24.$tag === 1) {
              const _ok = _bind$24;
              _tmp$19 = _ok._0;
            } else {
              const _err$2 = _bind$24;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$20 = _tmp$19;
            if (_tmp$20.$tag === 1) {
              const _Some = _tmp$20;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$19;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _tmp$19 = _ok._0;
        } else {
          return _bind$23;
        }
        const _tmp$20 = _tmp$19;
        if (_tmp$20.$tag === 1) {
          const _Some = _tmp$20;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS8888State__2(_payload, bindings$3, v_agent$2, v_brief$2, v_h$3, _cont_param$4, _cont$3, _err_cont$3, _arg$6);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS856(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _arg = _State_0._4;
        const v_c = _State_0._3;
        const v_h = _State_0._2;
        const bindings = _State_0._1;
        const _cont_param = _State_0._0;
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg, "equal", [_cont_param, false]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "dispatches"), "length"), 0]);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c, "state"), "csv"), "selected"), 0]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _arg$2 = _State_1._9;
        const _err_cont = _State_1._8;
        const _cont = _State_1._7;
        const v_pending = _State_1._6;
        const v_c$2 = _State_1._5;
        const v_h$2 = _State_1._4;
        const v_deferred_catalog = _State_1._3;
        const v_agent = _State_1._2;
        const bindings$2 = _State_1._1;
        const _cont_param$2 = _State_1._0;
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$2, "equal", [_cont_param$2, false]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$2, "clearTaskCsv", []);
        let _tmp$4;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$4 = _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "equal", [_tmp$4, false]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$2, "close", []);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$5 = { _0: "ok", _1: true };
        const _p$2 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
          const _p$3 = "moonsuite.agent-catalog.v1";
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "contract_id", _1: _p$3 }, { _0: "ok", _1: true }, { _0: "agents", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([v_agent.val]) }], 3))));
        });
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_deferred_catalog, "resolve", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, { _0: "json", _1: _p$2 }], 2))]);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _arg$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(v_pending, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$12 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS856(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS9538State__0(_cont_param$3, bindings$2, v_h$2, v_c$2, _arg$3));
            let _tmp$6;
            if (_bind$12.$tag === 1) {
              const _ok = _bind$12;
              _tmp$6 = _ok._0;
            } else {
              const _err$2 = _bind$12;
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
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$6 = _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$7 = _tmp$6;
        if (_tmp$7.$tag === 1) {
          const _Some = _tmp$7;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS9538State__0(_payload, bindings$2, v_h$2, v_c$2, _arg$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._8;
        const _cont$2 = _State_2._7;
        const v_h$3 = _State_2._6;
        const v_catalog_wait = _State_2._5;
        const v_deferred_catalog$2 = _State_2._4;
        const v_csv_file = _State_2._3;
        const v_agent$2 = _State_2._2;
        const bindings$3 = _State_2._1;
        const _cont_param$3 = _State_2._0;
        v_catalog_wait.val = true;
        v_catalog_wait.val;
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$3, "prepareTaskCsvRow", []);
        let v_pending$2;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          v_pending$2 = _ok._0;
        } else {
          return _bind$12;
        }
        const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$3, "selectTaskCsvRow", [1]);
        let _tmp$9;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$9 = _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$8, "equal", [_tmp$9, false]);
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _ok._0;
        } else {
          return _bind$14;
        }
        const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
        const _p$3 = "topic";
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$3, "mapTaskCsv", [_p$3, 1]);
        let _tmp$11;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$11 = _ok._0;
        } else {
          return _bind$15;
        }
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$10, "equal", [_tmp$11, false]);
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _ok._0;
        } else {
          return _bind$16;
        }
        const _arg$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
        const _tmp$12 = v_csv_file.val;
        const _p$4 = "a\nx";
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$12, [_p$4]);
        let _tmp$13;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _tmp$13 = _ok._0;
        } else {
          return _bind$17;
        }
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$3, "importTaskCsv", [_tmp$13]);
        let _tmp$14;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$14 = _ok._0;
        } else {
          return _bind$18;
        }
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$14, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$20 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS856(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS9538State__1(_cont_param$4, bindings$3, v_agent$2, v_deferred_catalog$2, v_h$3, _cont_param$3, v_pending$2, _cont$2, _err_cont$2, _arg$4));
            let _tmp$15;
            if (_bind$20.$tag === 1) {
              const _ok = _bind$20;
              _tmp$15 = _ok._0;
            } else {
              const _err$2 = _bind$20;
              _err = _err$2._0;
              break _L$2;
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
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _tmp$15 = _ok._0;
        } else {
          return _bind$19;
        }
        const _tmp$16 = _tmp$15;
        if (_tmp$16.$tag === 1) {
          const _Some = _tmp$16;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS9538State__1(_payload, bindings$3, v_agent$2, v_deferred_catalog$2, v_h$3, _cont_param$3, v_pending$2, _cont$2, _err_cont$2, _arg$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS857(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_next = _State_0._3;
      const v_preset = _State_0._2;
      const bindings = _State_0._1;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_next, "controller"), "reopen", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_preset.val, "id")]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_next, "controller"), "state"), "csv"), _M0FP36vectie14moondesk_2dweb6bridge11null__value]);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_next, "controller"), "state"), "taskValues"), _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0))]);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._6;
      const _cont = _State_1._5;
      const v_h = _State_1._4;
      const v_harness = _State_1._3;
      const v_preset = _State_1._2;
      const bindings = _State_1._1;
      const _cont_param = _State_1._0;
      const _p$2 = "topic";
      const _p$3 = "Manual";
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "editTaskInput", [_p$2, _p$3]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _p$4 = "audience";
      const _p$5 = "Reader";
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "editTaskInput", [_p$4, _p$5]);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "previewTask", []);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      const v_preview = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "state"), "taskPreview");
      const _p$6 = "topic";
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "mapTaskCsv", [_p$6, 1]);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "inspectTaskCsv", []);
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _ok._0;
      } else {
        return _bind$7;
      }
      const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "selectTaskCsvRow", [0]);
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _ok._0;
      } else {
        return _bind$8;
      }
      const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "state"), "taskPreview"), v_preview]);
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _ok._0;
      } else {
        return _bind$9;
      }
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "state"), "taskValues"), "topic");
      const _p$7 = "Manual";
      const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "equal", [_tmp$4, _p$7]);
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _ok._0;
      } else {
        return _bind$10;
      }
      const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "clearTaskCsv", []);
      if (_bind$11.$tag === 1) {
        const _ok = _bind$11;
        _ok._0;
      } else {
        return _bind$11;
      }
      const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "state"), "taskPreview"), v_preview]);
      if (_bind$12.$tag === 1) {
        const _ok = _bind$12;
        _ok._0;
      } else {
        return _bind$12;
      }
      const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_harness.val, [_M0FP36vectie14moondesk_2dweb6bridge4list([v_preset.val]), _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "storage", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "storage") }], 1))]);
      let v_next;
      if (_bind$13.$tag === 1) {
        const _ok = _bind$13;
        v_next = _ok._0;
      } else {
        return _bind$13;
      }
      const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_next, "controller"), "open", []);
      let _tmp$5;
      if (_bind$14.$tag === 1) {
        const _ok = _bind$14;
        _tmp$5 = _ok._0;
      } else {
        return _bind$14;
      }
      const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$5, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$16 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS857(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS10238State__0(_cont_param$2, bindings, v_preset, v_next));
          let _tmp$6;
          if (_bind$16.$tag === 1) {
            const _ok = _bind$16;
            _tmp$6 = _ok._0;
          } else {
            const _err$2 = _bind$16;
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
      if (_bind$15.$tag === 1) {
        const _ok = _bind$15;
        _tmp$6 = _ok._0;
      } else {
        return _bind$15;
      }
      const _tmp$7 = _tmp$6;
      if (_tmp$7.$tag === 1) {
        const _Some = _tmp$7;
        const _payload = _Some._0;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS10238State__0(_payload, bindings, v_preset, v_next);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS858(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_c = _State_0._3;
      const v_h = _State_0._2;
      const bindings = _State_0._1;
      const _p$2 = "topic";
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "mapTaskCsv", [_p$2, 0]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "inspectTaskCsv", []);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c, "state"), "csv"), "inspected"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "errors"), "length"), 0]);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c, "state"), "csv"), "inspected"), _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "errors"), _M0FP36vectie14moondesk_2dweb6bridge4text(0));
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
      const _p$3 = "48,000";
      const _p$4 = "";
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "match", [_tmp$4, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$3, _p$4])]);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "selectTaskCsvRow", [1]);
      let _tmp$7;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$7 = _ok._0;
      } else {
        return _bind$7;
      }
      const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "equal", [_tmp$7, false]);
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _ok._0;
      } else {
        return _bind$8;
      }
      const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "dispatches"), "length"), 0]);
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _ok._0;
      } else {
        return _bind$9;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._8;
      const _cont = _State_1._7;
      const v_c = _State_1._6;
      const v_h = _State_1._5;
      const v_large = _State_1._4;
      const v_csv_file = _State_1._3;
      const v_preset = _State_1._2;
      const bindings = _State_1._1;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "reopen", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_preset.val, "id")]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "specialistBrief"), [v_large]);
      let _tmp$4;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$4 = _ok._0;
      } else {
        return _bind$4;
      }
      const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$4, "length"), 48000, "<");
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "ok", [_p$2]);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$5 = v_csv_file.val;
      const _p$3 = "Topic\nShort\n";
      const _p$4 = "x";
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_p$4, "repeat", [4000]);
      let _tmp$6;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$6 = _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$5, [_M0FP36vectie14moondesk_2dweb6bridge3add(_p$3, _tmp$6)]);
      let _tmp$7;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$7 = _ok._0;
      } else {
        return _bind$7;
      }
      const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "importTaskCsv", [_tmp$7]);
      let _tmp$8;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$8 = _ok._0;
      } else {
        return _bind$8;
      }
      const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$8, (_cont_param) => {
        let _err;
        _L: {
          const _bind$10 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS858(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS10558State__0(_cont_param, bindings, v_h, v_c));
          let _tmp$9;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _tmp$9 = _ok._0;
          } else {
            const _err$2 = _bind$10;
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
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS10558State__0(_payload, bindings, v_h, v_c);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS859(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _arg = _State_0._3;
        const v_next = _State_0._2;
        const bindings = _State_0._1;
        const _cont_param = _State_0._0;
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg, "equal", [_cont_param, false]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_next, "controller"), "state"), "status");
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$2 = "Catalog offline";
        const _p$3 = "";
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "match", [_tmp$4, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$2, _p$3])]);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_next, "controller"), "state"), "csv"), "selected"), 0]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._5;
        const _cont = _State_1._4;
        const v_next$2 = _State_1._3;
        const v_fail_catalog = _State_1._2;
        const bindings$2 = _State_1._1;
        v_fail_catalog.val = true;
        v_fail_catalog.val;
        const _arg$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_next$2, "controller"), "prepareTaskCsvRow", []);
        let _tmp$6;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$6 = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$6, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$8 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS859(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS10898State__0(_cont_param$2, bindings$2, v_next$2, _arg$2));
            let _tmp$7;
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              _tmp$7 = _ok._0;
            } else {
              const _err$2 = _bind$8;
              _err = _err$2._0;
              break _L$2;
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
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$7 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$8 = _tmp$7;
        if (_tmp$8.$tag === 1) {
          const _Some = _tmp$8;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS10898State__0(_payload, bindings$2, v_next$2, _arg$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _arg$3 = _State_2._10;
        const _err_cont$2 = _State_2._9;
        const _cont$2 = _State_2._8;
        const v_previous = _State_2._7;
        const v_c = _State_2._6;
        const v_imported = _State_2._5;
        const v_harness = _State_2._4;
        const v_preset = _State_2._3;
        const v_agent = _State_2._2;
        const bindings$3 = _State_2._1;
        const _cont_param$2 = _State_2._0;
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$3, "equal", [_cont_param$2, false]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c, "state"), "csv"), v_previous]);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const v_fail_catalog$2 = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
        const _tmp$9 = v_harness.val;
        const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge4list([v_preset.val]);
        const _p$4 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$3, _err_cont$3) => {
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_fail_catalog$2.val)) {
            const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
            const _p$5 = "Catalog offline";
            const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$11, [_p$5]);
            let _tmp$12;
            if (_bind$10.$tag === 1) {
              const _ok = _bind$10;
              _tmp$12 = _ok._0;
            } else {
              return _bind$10;
            }
            const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$12);
            let _tmp$13;
            if (_bind$11.$tag === 1) {
              const _ok = _bind$11;
              _tmp$13 = _ok._0;
            } else {
              return _bind$11;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$13));
          }
          const _tmp$11 = { _0: "ok", _1: true };
          const _p$5 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$4, _err_cont$4) => {
            const _p$6 = "moonsuite.agent-catalog.v1";
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "contract_id", _1: _p$6 }, { _0: "ok", _1: true }, { _0: "agents", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([v_agent.val]) }], 3))));
          });
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$11, { _0: "json", _1: _p$5 }], 2))));
        });
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$9, [_tmp$10, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "fetch", _1: _p$4 }], 1))]);
        let v_next$3;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          v_next$3 = _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_imported.val, [v_next$3]);
        let _tmp$11;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$11 = _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$11, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$13 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS859(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS10898State__1(_cont_param$3, bindings$3, v_fail_catalog$2, v_next$3, _cont$2, _err_cont$2));
            let _tmp$12;
            if (_bind$13.$tag === 1) {
              const _ok = _bind$13;
              _tmp$12 = _ok._0;
            } else {
              const _err$2 = _bind$13;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$13 = _tmp$12;
            if (_tmp$13.$tag === 1) {
              const _Some = _tmp$13;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$12;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$12 = _ok._0;
        } else {
          return _bind$12;
        }
        const _tmp$13 = _tmp$12;
        if (_tmp$13.$tag === 1) {
          const _Some = _tmp$13;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS10898State__1(_payload, bindings$3, v_fail_catalog$2, v_next$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._9;
        const _cont$3 = _State_3._8;
        const v_previous$2 = _State_3._7;
        const v_c$2 = _State_3._6;
        const v_imported$2 = _State_3._5;
        const v_harness$2 = _State_3._4;
        const v_preset$2 = _State_3._3;
        const v_agent$2 = _State_3._2;
        const bindings$4 = _State_3._1;
        const _arg$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
        const _tmp$14 = { _0: "size", _1: 1 };
        const _p$5 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$4, _err_cont$4) => {
          const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_M0FP36vectie14moondesk_2dweb6bridge6global("ArrayBuffer"), [_M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "taskCsvLimits"), "bytes"), 1)]);
          let _tmp$15;
          if (_bind$13.$tag === 1) {
            const _ok = _bind$13;
            _tmp$15 = _ok._0;
          } else {
            return _bind$13;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$15));
        });
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$2, "importTaskCsv", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$14, { _0: "arrayBuffer", _1: _p$5 }], 2))]);
        let _tmp$15;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$15 = _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$15, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$15 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS859(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS10898State__2(_cont_param$3, bindings$4, v_agent$2, v_preset$2, v_harness$2, v_imported$2, v_c$2, v_previous$2, _cont$3, _err_cont$3, _arg$4));
            let _tmp$16;
            if (_bind$15.$tag === 1) {
              const _ok = _bind$15;
              _tmp$16 = _ok._0;
            } else {
              const _err$2 = _bind$15;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$17 = _tmp$16;
            if (_tmp$17.$tag === 1) {
              const _Some = _tmp$17;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$16;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$16 = _ok._0;
        } else {
          return _bind$14;
        }
        const _tmp$17 = _tmp$16;
        if (_tmp$17.$tag === 1) {
          const _Some = _tmp$17;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS10898State__2(_payload, bindings$4, v_agent$2, v_preset$2, v_harness$2, v_imported$2, v_c$2, v_previous$2, _cont$3, _err_cont$3, _arg$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 4: {
        const _$42$for_4 = _state$2;
        const _err_cont$4 = _$42$for_4._12;
        const _cont$4 = _$42$for_4._11;
        const _bind$15 = _$42$for_4._10;
        const _bind$16 = _$42$for_4._9;
        const v_previous$3 = _$42$for_4._8;
        const v_c$3 = _$42$for_4._7;
        const v_h = _$42$for_4._6;
        const v_imported$3 = _$42$for_4._5;
        const v_harness$3 = _$42$for_4._4;
        const v_preset$3 = _$42$for_4._3;
        const v_agent$3 = _$42$for_4._2;
        const bindings$5 = _$42$for_4._1;
        const _ = _$42$for_4._0;
        if (_ < _bind$16) {
          const item_16639 = _bind$15[_];
          const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h, "setAgents", [item_16639]);
          if (_bind$17.$tag === 1) {
            const _ok = _bind$17;
            _ok._0;
          } else {
            return _bind$17;
          }
          const _arg$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert");
          const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$3, "prepareTaskCsvRow", []);
          let _tmp$18;
          if (_bind$18.$tag === 1) {
            const _ok = _bind$18;
            _tmp$18 = _ok._0;
          } else {
            return _bind$18;
          }
          const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$18, (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$20 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS859(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS10898State__5(_cont_param$3, bindings$5, v_agent$3, v_preset$3, v_harness$3, v_imported$3, v_h, v_c$3, v_previous$3, _, _bind$16, _bind$15, _cont$4, _err_cont$4, _arg$5));
              let _tmp$19;
              if (_bind$20.$tag === 1) {
                const _ok = _bind$20;
                _tmp$19 = _ok._0;
              } else {
                const _err$2 = _bind$20;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$20 = _tmp$19;
              if (_tmp$20.$tag === 1) {
                const _Some = _tmp$20;
                const _payload = _Some._0;
                _cont$4(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$4(_err);
          }, _err_cont$4);
          let _tmp$19;
          if (_bind$19.$tag === 1) {
            const _ok = _bind$19;
            _tmp$19 = _ok._0;
          } else {
            return _bind$19;
          }
          const _tmp$20 = _tmp$19;
          if (_tmp$20.$tag === 1) {
            const _Some = _tmp$20;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS10898State__5(_payload, bindings$5, v_agent$3, v_preset$3, v_harness$3, v_imported$3, v_h, v_c$3, v_previous$3, _, _bind$16, _bind$15, _cont$4, _err_cont$4, _arg$5);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS10898State__3(undefined, bindings$5, v_agent$3, v_preset$3, v_harness$3, v_imported$3, v_c$3, v_previous$3, _cont$4, _err_cont$4);
          continue _L;
        }
      }
      case 5: {
        const _State_5 = _state$2;
        const _arg$5 = _State_5._14;
        const _err_cont$5 = _State_5._13;
        const _cont$5 = _State_5._12;
        const _bind$17 = _State_5._11;
        const _bind$18 = _State_5._10;
        const _$2 = _State_5._9;
        const v_previous$4 = _State_5._8;
        const v_c$4 = _State_5._7;
        const v_h$2 = _State_5._6;
        const v_imported$4 = _State_5._5;
        const v_harness$4 = _State_5._4;
        const v_preset$4 = _State_5._3;
        const v_agent$4 = _State_5._2;
        const bindings$6 = _State_5._1;
        const _cont_param$3 = _State_5._0;
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$5, "equal", [_cont_param$3, false]);
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _ok._0;
        } else {
          return _bind$19;
        }
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$6, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$2, "dispatches"), "length"), 0]);
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _ok._0;
        } else {
          return _bind$20;
        }
        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$6, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$4, "state"), "csv"), v_previous$4]);
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _ok._0;
        } else {
          return _bind$21;
        }
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS10899_2afor__4(_$2 + 1 | 0, bindings$6, v_agent$4, v_preset$4, v_harness$4, v_imported$4, v_h$2, v_c$4, v_previous$4, _bind$18, _bind$17, _cont$5, _err_cont$5);
        continue _L;
      }
      default: {
        const _State_6 = _state$2;
        const _err_cont$6 = _State_6._9;
        const _cont$6 = _State_6._8;
        const v_h$3 = _State_6._7;
        const v_copy = _State_6._6;
        const v_imported$5 = _State_6._5;
        const v_harness$5 = _State_6._4;
        const v_preset$5 = _State_6._3;
        const v_agent$5 = _State_6._2;
        const bindings$7 = _State_6._1;
        const _cont_param$4 = _State_6._0;
        const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_copy, [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$4, "state"), "csv")]);
        let v_previous$5;
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          v_previous$5 = _ok._0;
        } else {
          return _bind$22;
        }
        const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
        const object_16666 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_16666, v_agent$5.val]);
        const _p$6 = "unavailable";
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_16666, "status", _p$6);
        const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge4list([object_16666]);
        const object_16705 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_16705, v_agent$5.val]);
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_16705, "capabilities", _M0FP36vectie14moondesk_2dweb6bridge4list([]));
        const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$18, _tmp$19, _M0FP36vectie14moondesk_2dweb6bridge4list([object_16705])]));
        const _bind$24 = _bind$23.len;
        const _bind$25 = _bind$23.buf;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS10899_2afor__4(0, bindings$7, v_agent$5, v_preset$5, v_harness$5, v_imported$5, v_h$3, _cont_param$4, v_previous$5, _bind$24, _bind$25, _cont$6, _err_cont$6);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS860(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_raw = _State_0._5;
        const v_c = _State_0._4;
        const v_h = _State_0._3;
        const v_preset = _State_0._2;
        const bindings = _State_0._1;
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c, "state"), "csv"), "inspected"), _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "values"), "topic");
        const _p$2 = "Corrected 001.00";
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "equal", [_tmp$4, _p$2]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "save", []);
        let _tmp$6;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$6 = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "equal", [_tmp$6, true]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "storage");
        const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "specialistStorageKeyFor");
        const _p$3 = "csv-library";
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$9, [_p$3]);
        let _tmp$10;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$10 = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$8, "getItem", [_tmp$10]);
        let _tmp$11;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$11 = _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$7, "equal", [_tmp$11, v_raw]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "exportSaved", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_preset.val, "id")]);
        let _tmp$13;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$13 = _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$13, "content");
        const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$4 = "Corrected 001\\.00";
        const _p$5 = "";
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$12, "doesNotMatch", [_tmp$14, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$15, [_p$4, _p$5])]);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _arg = _State_1._11;
        const _err_cont = _State_1._10;
        const _cont = _State_1._9;
        const v_row = _State_1._8;
        const v_creator = _State_1._7;
        const v_originals = _State_1._6;
        const v_raw$2 = _State_1._5;
        const v_c$2 = _State_1._4;
        const v_h$2 = _State_1._3;
        const v_preset$2 = _State_1._2;
        const bindings$2 = _State_1._1;
        const _cont_param = _State_1._0;
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg, "equal", [_cont_param, false]);
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$2, "dispatches"), "length"), 1]);
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$2, "dispatches"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), _M0FP36vectie14moondesk_2dweb6bridge4text(2)), _M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "brief")]);
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$2, "state"), "csv"), "rows"), v_originals]);
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _ok._0;
        } else {
          return _bind$14;
        }
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$2, "state"), "created"), v_creator]);
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _ok._0;
        } else {
          return _bind$15;
        }
        const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h$2, "storage");
        const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "specialistStorageKeyFor");
        const _p$6 = "csv-library";
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$18, [_p$6]);
        let _tmp$19;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$19 = _ok._0;
        } else {
          return _bind$16;
        }
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$17, "getItem", [_tmp$19]);
        let _tmp$20;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _tmp$20 = _ok._0;
        } else {
          return _bind$17;
        }
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$16, "equal", [_tmp$20, v_raw$2]);
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _ok._0;
        } else {
          return _bind$18;
        }
        const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _p$7 = "topic";
        const _p$8 = "Racing change";
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$2, "editTaskCsvRowInput", [_p$7, _p$8]);
        let _tmp$22;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _tmp$22 = _ok._0;
        } else {
          return _bind$19;
        }
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$21, "equal", [_tmp$22, false]);
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _ok._0;
        } else {
          return _bind$20;
        }
        const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$2, "resetTaskCsvRow", [1]);
        let _tmp$24;
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _tmp$24 = _ok._0;
        } else {
          return _bind$21;
        }
        const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$23, "equal", [_tmp$24, false]);
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _ok._0;
        } else {
          return _bind$22;
        }
        const _p$9 = "specialist-prepared";
        const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
        const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$2, "dispatches"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), _M0FP36vectie14moondesk_2dweb6bridge4text(3))]);
        let _tmp$26;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _tmp$26 = _ok._0;
        } else {
          return _bind$23;
        }
        const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$25, "stringify", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "request_id", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$26, "request_id") }], 1))]);
        let _tmp$27;
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _tmp$27 = _ok._0;
        } else {
          return _bind$24;
        }
        const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$2, "receive", [_p$9, _tmp$27]);
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _ok._0;
        } else {
          return _bind$25;
        }
        const _bind$26 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$2, "open", []);
        let _tmp$28;
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _tmp$28 = _ok._0;
        } else {
          return _bind$26;
        }
        const _bind$27 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$28, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$28 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS860(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS12228State__0(_cont_param$2, bindings$2, v_preset$2, v_h$2, v_c$2, v_raw$2));
            let _tmp$29;
            if (_bind$28.$tag === 1) {
              const _ok = _bind$28;
              _tmp$29 = _ok._0;
            } else {
              const _err$2 = _bind$28;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$30 = _tmp$29;
            if (_tmp$30.$tag === 1) {
              const _Some = _tmp$30;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$29;
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          _tmp$29 = _ok._0;
        } else {
          return _bind$27;
        }
        const _tmp$30 = _tmp$29;
        if (_tmp$30.$tag === 1) {
          const _Some = _tmp$30;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS12228State__0(_payload, bindings$2, v_preset$2, v_h$2, v_c$2, v_raw$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _arg$2 = _State_2._11;
        const _err_cont$2 = _State_2._10;
        const _cont$2 = _State_2._9;
        const v_row$2 = _State_2._8;
        const v_creator$2 = _State_2._7;
        const v_originals$2 = _State_2._6;
        const v_raw$3 = _State_2._5;
        const v_c$3 = _State_2._4;
        const v_h$3 = _State_2._3;
        const v_preset$3 = _State_2._2;
        const bindings$3 = _State_2._1;
        const _cont_param$2 = _State_2._0;
        const _bind$28 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$2, "equal", [_cont_param$2, true]);
        if (_bind$28.$tag === 1) {
          const _ok = _bind$28;
          _ok._0;
        } else {
          return _bind$28;
        }
        const _arg$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
        const _bind$29 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$3, "prepareTaskCsvRow", []);
        let _tmp$31;
        if (_bind$29.$tag === 1) {
          const _ok = _bind$29;
          _tmp$31 = _ok._0;
        } else {
          return _bind$29;
        }
        const _bind$30 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$31, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$31 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS860(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS12228State__1(_cont_param$3, bindings$3, v_preset$3, v_h$3, v_c$3, v_raw$3, v_originals$2, v_creator$2, v_row$2, _cont$2, _err_cont$2, _arg$3));
            let _tmp$32;
            if (_bind$31.$tag === 1) {
              const _ok = _bind$31;
              _tmp$32 = _ok._0;
            } else {
              const _err$2 = _bind$31;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$33 = _tmp$32;
            if (_tmp$33.$tag === 1) {
              const _Some = _tmp$33;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$32;
        if (_bind$30.$tag === 1) {
          const _ok = _bind$30;
          _tmp$32 = _ok._0;
        } else {
          return _bind$30;
        }
        const _tmp$33 = _tmp$32;
        if (_tmp$33.$tag === 1) {
          const _Some = _tmp$33;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS12228State__1(_payload, bindings$3, v_preset$3, v_h$3, v_c$3, v_raw$3, v_originals$2, v_creator$2, v_row$2, _cont$2, _err_cont$2, _arg$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _arg$4 = _State_3._11;
        const _err_cont$3 = _State_3._10;
        const _cont$3 = _State_3._9;
        const v_row$3 = _State_3._8;
        const v_creator$3 = _State_3._7;
        const v_originals$3 = _State_3._6;
        const v_raw$4 = _State_3._5;
        const v_c$4 = _State_3._4;
        const v_h$4 = _State_3._3;
        const v_preset$4 = _State_3._2;
        const bindings$4 = _State_3._1;
        const _cont_param$3 = _State_3._0;
        const _bind$31 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$4, "equal", [_cont_param$3, false]);
        if (_bind$31.$tag === 1) {
          const _ok = _bind$31;
          _ok._0;
        } else {
          return _bind$31;
        }
        const _tmp$34 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
        const _bind$32 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$4, "selectTaskCsvRow", [1]);
        let _tmp$35;
        if (_bind$32.$tag === 1) {
          const _ok = _bind$32;
          _tmp$35 = _ok._0;
        } else {
          return _bind$32;
        }
        const _bind$33 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$34, "equal", [_tmp$35, true]);
        if (_bind$33.$tag === 1) {
          const _ok = _bind$33;
          _ok._0;
        } else {
          return _bind$33;
        }
        const _arg$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
        const _bind$34 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$4, "prepareTaskCsvRow", []);
        let _tmp$36;
        if (_bind$34.$tag === 1) {
          const _ok = _bind$34;
          _tmp$36 = _ok._0;
        } else {
          return _bind$34;
        }
        const _bind$35 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$36, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$36 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS860(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS12228State__2(_cont_param$4, bindings$4, v_preset$4, v_h$4, v_c$4, v_raw$4, v_originals$3, v_creator$3, v_row$3, _cont$3, _err_cont$3, _arg$5));
            let _tmp$37;
            if (_bind$36.$tag === 1) {
              const _ok = _bind$36;
              _tmp$37 = _ok._0;
            } else {
              const _err$2 = _bind$36;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$38 = _tmp$37;
            if (_tmp$38.$tag === 1) {
              const _Some = _tmp$38;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$37;
        if (_bind$35.$tag === 1) {
          const _ok = _bind$35;
          _tmp$37 = _ok._0;
        } else {
          return _bind$35;
        }
        const _tmp$38 = _tmp$37;
        if (_tmp$38.$tag === 1) {
          const _Some = _tmp$38;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS12228State__2(_payload, bindings$4, v_preset$4, v_h$4, v_c$4, v_raw$4, v_originals$3, v_creator$3, v_row$3, _cont$3, _err_cont$3, _arg$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _arg$6 = _State_4._10;
        const _err_cont$4 = _State_4._9;
        const _cont$4 = _State_4._8;
        const v_creator$4 = _State_4._7;
        const v_originals$4 = _State_4._6;
        const v_raw$5 = _State_4._5;
        const v_c$5 = _State_4._4;
        const v_h$5 = _State_4._3;
        const v_preset$5 = _State_4._2;
        const bindings$5 = _State_4._1;
        const _cont_param$4 = _State_4._0;
        const _bind$36 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$6, "equal", [_cont_param$4, false]);
        if (_bind$36.$tag === 1) {
          const _ok = _bind$36;
          _ok._0;
        } else {
          return _bind$36;
        }
        const _tmp$39 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert");
        const _p$10 = "topic";
        const _p$11 = "Corrected 001.00";
        const _bind$37 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$5, "editTaskCsvRowInput", [_p$10, _p$11]);
        let _tmp$40;
        if (_bind$37.$tag === 1) {
          const _ok = _bind$37;
          _tmp$40 = _ok._0;
        } else {
          return _bind$37;
        }
        const _bind$38 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$39, "equal", [_tmp$40, true]);
        if (_bind$38.$tag === 1) {
          const _ok = _bind$38;
          _ok._0;
        } else {
          return _bind$38;
        }
        const _tmp$41 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert");
        const _bind$39 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$5, "applyTaskCsvRowEdit", []);
        let _tmp$42;
        if (_bind$39.$tag === 1) {
          const _ok = _bind$39;
          _tmp$42 = _ok._0;
        } else {
          return _bind$39;
        }
        const _bind$40 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$41, "equal", [_tmp$42, true]);
        if (_bind$40.$tag === 1) {
          const _ok = _bind$40;
          _ok._0;
        } else {
          return _bind$40;
        }
        const _bind$41 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$5, "state"), "csv"), "selected"), _M0FP36vectie14moondesk_2dweb6bridge11null__value]);
        if (_bind$41.$tag === 1) {
          const _ok = _bind$41;
          _ok._0;
        } else {
          return _bind$41;
        }
        const v_row$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$5, "state"), "csv"), "inspected"), _M0FP36vectie14moondesk_2dweb6bridge4text(1));
        const _bind$42 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_row$4, "errors"), _M0FP36vectie14moondesk_2dweb6bridge4list([])]);
        if (_bind$42.$tag === 1) {
          const _ok = _bind$42;
          _ok._0;
        } else {
          return _bind$42;
        }
        const _tmp$43 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert");
        const _tmp$44 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_row$4, "corrected");
        const _p$12 = "topic";
        const _bind$43 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$43, "deepEqual", [_tmp$44, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$12])]);
        if (_bind$43.$tag === 1) {
          const _ok = _bind$43;
          _ok._0;
        } else {
          return _bind$43;
        }
        const _tmp$45 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert");
        const _tmp$46 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_row$4, "originalValues"), "topic");
        const _p$13 = "";
        const _bind$44 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$45, "equal", [_tmp$46, _p$13]);
        if (_bind$44.$tag === 1) {
          const _ok = _bind$44;
          _ok._0;
        } else {
          return _bind$44;
        }
        const _tmp$47 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert");
        const _tmp$48 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_row$4, "brief");
        const _tmp$49 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$14 = "Compare Corrected 001.00 for Founder";
        const _p$15 = "";
        const _bind$45 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$47, "match", [_tmp$48, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$49, [_p$14, _p$15])]);
        if (_bind$45.$tag === 1) {
          const _ok = _bind$45;
          _ok._0;
        } else {
          return _bind$45;
        }
        const _arg$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert");
        const _bind$46 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$5, "prepareTaskCsvRow", []);
        let _tmp$50;
        if (_bind$46.$tag === 1) {
          const _ok = _bind$46;
          _tmp$50 = _ok._0;
        } else {
          return _bind$46;
        }
        const _bind$47 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$50, (_cont_param$5) => {
          let _err;
          _L$2: {
            const _bind$48 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS860(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS12228State__3(_cont_param$5, bindings$5, v_preset$5, v_h$5, v_c$5, v_raw$5, v_originals$4, v_creator$4, v_row$4, _cont$4, _err_cont$4, _arg$7));
            let _tmp$51;
            if (_bind$48.$tag === 1) {
              const _ok = _bind$48;
              _tmp$51 = _ok._0;
            } else {
              const _err$2 = _bind$48;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$52 = _tmp$51;
            if (_tmp$52.$tag === 1) {
              const _Some = _tmp$52;
              const _payload = _Some._0;
              _cont$4(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$51;
        if (_bind$47.$tag === 1) {
          const _ok = _bind$47;
          _tmp$51 = _ok._0;
        } else {
          return _bind$47;
        }
        const _tmp$52 = _tmp$51;
        if (_tmp$52.$tag === 1) {
          const _Some = _tmp$52;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS12228State__3(_payload, bindings$5, v_preset$5, v_h$5, v_c$5, v_raw$5, v_originals$4, v_creator$4, v_row$4, _cont$4, _err_cont$4, _arg$7);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._6;
        const _cont$5 = _State_5._5;
        const v_h$6 = _State_5._4;
        const v_copy = _State_5._3;
        const v_preset$6 = _State_5._2;
        const bindings$6 = _State_5._1;
        const _cont_param$5 = _State_5._0;
        const _tmp$53 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h$6, "storage");
        const _tmp$54 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$6, "specialistStorageKeyFor");
        const _p$16 = "csv-library";
        const _bind$48 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$54, [_p$16]);
        let _tmp$55;
        if (_bind$48.$tag === 1) {
          const _ok = _bind$48;
          _tmp$55 = _ok._0;
        } else {
          return _bind$48;
        }
        const _bind$49 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$53, "getItem", [_tmp$55]);
        let v_raw$6;
        if (_bind$49.$tag === 1) {
          const _ok = _bind$49;
          v_raw$6 = _ok._0;
        } else {
          return _bind$49;
        }
        const _bind$50 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_copy, [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$5, "state"), "csv"), "rows")]);
        let v_originals$5;
        if (_bind$50.$tag === 1) {
          const _ok = _bind$50;
          v_originals$5 = _ok._0;
        } else {
          return _bind$50;
        }
        const _bind$51 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_copy, [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$5, "state"), "created")]);
        let v_creator$5;
        if (_bind$51.$tag === 1) {
          const _ok = _bind$51;
          v_creator$5 = _ok._0;
        } else {
          return _bind$51;
        }
        const _tmp$56 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$6, "assert");
        const _bind$52 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$5, "selectTaskCsvRow", [1]);
        let _tmp$57;
        if (_bind$52.$tag === 1) {
          const _ok = _bind$52;
          _tmp$57 = _ok._0;
        } else {
          return _bind$52;
        }
        const _bind$53 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$56, "equal", [_tmp$57, false]);
        if (_bind$53.$tag === 1) {
          const _ok = _bind$53;
          _ok._0;
        } else {
          return _bind$53;
        }
        const _tmp$58 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$6, "assert");
        const _bind$54 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$5, "beginTaskCsvRowEdit", [1]);
        let _tmp$59;
        if (_bind$54.$tag === 1) {
          const _ok = _bind$54;
          _tmp$59 = _ok._0;
        } else {
          return _bind$54;
        }
        const _bind$55 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$58, "equal", [_tmp$59, true]);
        if (_bind$55.$tag === 1) {
          const _ok = _bind$55;
          _ok._0;
        } else {
          return _bind$55;
        }
        const _bind$56 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$6, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$5, "state"), "csv"), "selected"), _M0FP36vectie14moondesk_2dweb6bridge11null__value]);
        if (_bind$56.$tag === 1) {
          const _ok = _bind$56;
          _ok._0;
        } else {
          return _bind$56;
        }
        const _arg$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$6, "assert");
        const _bind$57 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$5, "prepareTaskCsvRow", []);
        let _tmp$60;
        if (_bind$57.$tag === 1) {
          const _ok = _bind$57;
          _tmp$60 = _ok._0;
        } else {
          return _bind$57;
        }
        const _bind$58 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$60, (_cont_param$6) => {
          let _err;
          _L$2: {
            const _bind$59 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS860(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS12228State__4(_cont_param$6, bindings$6, v_preset$6, v_h$6, _cont_param$5, v_raw$6, v_originals$5, v_creator$5, _cont$5, _err_cont$5, _arg$8));
            let _tmp$61;
            if (_bind$59.$tag === 1) {
              const _ok = _bind$59;
              _tmp$61 = _ok._0;
            } else {
              const _err$2 = _bind$59;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$62 = _tmp$61;
            if (_tmp$62.$tag === 1) {
              const _Some = _tmp$62;
              const _payload = _Some._0;
              _cont$5(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$5(_err);
        }, _err_cont$5);
        let _tmp$61;
        if (_bind$58.$tag === 1) {
          const _ok = _bind$58;
          _tmp$61 = _ok._0;
        } else {
          return _bind$58;
        }
        const _tmp$62 = _tmp$61;
        if (_tmp$62.$tag === 1) {
          const _Some = _tmp$62;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS12228State__4(_payload, bindings$6, v_preset$6, v_h$6, _cont_param$5, v_raw$6, v_originals$5, v_creator$5, _cont$5, _err_cont$5, _arg$8);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS861(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _arg = _State_0._3;
        const v_h = _State_0._2;
        const bindings = _State_0._1;
        const _cont_param = _State_0._0;
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg, "equal", [_cont_param, true]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "dispatches"), "length"), 1]);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "dispatches"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), _M0FP36vectie14moondesk_2dweb6bridge4text(2));
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$2 = "correction|Unapplied";
        const _p$3 = "";
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "doesNotMatch", [_tmp$4, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$2, _p$3])]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _arg$2 = _State_1._7;
        const _err_cont = _State_1._6;
        const _cont = _State_1._5;
        const v_corrected = _State_1._4;
        const v_c = _State_1._3;
        const v_h$2 = _State_1._2;
        const bindings$2 = _State_1._1;
        const _cont_param$2 = _State_1._0;
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$2, "equal", [_cont_param$2, false]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "inspectTaskCsv", []);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "selectTaskCsvRow", [0]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c, "state"), "csv"), "inspected"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "values"), "topic");
        const _p$4 = "001.00";
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "equal", [_tmp$7, _p$4]);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert"), "notEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c, "state"), "csv"), "inspected"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "brief"), v_corrected]);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _arg$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "prepareTaskCsvRow", []);
        let _tmp$8;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$8 = _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$8, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$13 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS861(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS13398State__0(_cont_param$3, bindings$2, v_h$2, _arg$3));
            let _tmp$9;
            if (_bind$13.$tag === 1) {
              const _ok = _bind$13;
              _tmp$9 = _ok._0;
            } else {
              const _err$2 = _bind$13;
              _err = _err$2._0;
              break _L$2;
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
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$9 = _ok._0;
        } else {
          return _bind$12;
        }
        const _tmp$10 = _tmp$9;
        if (_tmp$10.$tag === 1) {
          const _Some = _tmp$10;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS13398State__0(_payload, bindings$2, v_h$2, _arg$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _arg$4 = _State_2._7;
        const _err_cont$2 = _State_2._6;
        const _cont$2 = _State_2._5;
        const v_corrected$2 = _State_2._4;
        const v_c$2 = _State_2._3;
        const v_h$3 = _State_2._2;
        const bindings$3 = _State_2._1;
        const _cont_param$3 = _State_2._0;
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$4, "equal", [_cont_param$3, false]);
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _ok._0;
        } else {
          return _bind$13;
        }
        const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$2, "selectTaskCsvRow", [1]);
        let _tmp$12;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$12 = _ok._0;
        } else {
          return _bind$14;
        }
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$11, "equal", [_tmp$12, false]);
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _ok._0;
        } else {
          return _bind$15;
        }
        const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$2, "inspectTaskCsv", []);
        let _tmp$14;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$14 = _ok._0;
        } else {
          return _bind$16;
        }
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$13, "equal", [_tmp$14, false]);
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _ok._0;
        } else {
          return _bind$17;
        }
        const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$2, "cancelTaskCsvRowEdit", []);
        let _tmp$16;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$16 = _ok._0;
        } else {
          return _bind$18;
        }
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$15, "equal", [_tmp$16, true]);
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _ok._0;
        } else {
          return _bind$19;
        }
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$2, "state"), "csv"), "inspected"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "brief"), v_corrected$2]);
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _ok._0;
        } else {
          return _bind$20;
        }
        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$2, "state"), "csv"), "selected"), _M0FP36vectie14moondesk_2dweb6bridge11null__value]);
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _ok._0;
        } else {
          return _bind$21;
        }
        const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$2, "selectTaskCsvRow", [0]);
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _ok._0;
        } else {
          return _bind$22;
        }
        const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
        const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$2, "resetTaskCsvRow", [0]);
        let _tmp$18;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _tmp$18 = _ok._0;
        } else {
          return _bind$23;
        }
        const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$17, "equal", [_tmp$18, true]);
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _ok._0;
        } else {
          return _bind$24;
        }
        const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$2, "state"), "csv"), "inspected"), "length"), 0]);
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _ok._0;
        } else {
          return _bind$25;
        }
        const _arg$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
        const _bind$26 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$2, "prepareTaskCsvRow", []);
        let _tmp$19;
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _tmp$19 = _ok._0;
        } else {
          return _bind$26;
        }
        const _bind$27 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$19, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$28 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS861(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS13398State__1(_cont_param$4, bindings$3, v_h$3, v_c$2, v_corrected$2, _cont$2, _err_cont$2, _arg$5));
            let _tmp$20;
            if (_bind$28.$tag === 1) {
              const _ok = _bind$28;
              _tmp$20 = _ok._0;
            } else {
              const _err$2 = _bind$28;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$21 = _tmp$20;
            if (_tmp$21.$tag === 1) {
              const _Some = _tmp$21;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$20;
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          _tmp$20 = _ok._0;
        } else {
          return _bind$27;
        }
        const _tmp$21 = _tmp$20;
        if (_tmp$21.$tag === 1) {
          const _Some = _tmp$21;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS13398State__1(_payload, bindings$3, v_h$3, v_c$2, v_corrected$2, _cont$2, _err_cont$2, _arg$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._4;
        const _cont$3 = _State_3._3;
        const v_h$4 = _State_3._2;
        const bindings$4 = _State_3._1;
        const _cont_param$4 = _State_3._0;
        const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
        const _bind$28 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$4, "beginTaskCsvRowEdit", [0]);
        let _tmp$23;
        if (_bind$28.$tag === 1) {
          const _ok = _bind$28;
          _tmp$23 = _ok._0;
        } else {
          return _bind$28;
        }
        const _bind$29 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$22, "equal", [_tmp$23, true]);
        if (_bind$29.$tag === 1) {
          const _ok = _bind$29;
          _ok._0;
        } else {
          return _bind$29;
        }
        const _p$5 = "topic";
        const _p$6 = "First correction";
        const _bind$30 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$4, "editTaskCsvRowInput", [_p$5, _p$6]);
        if (_bind$30.$tag === 1) {
          const _ok = _bind$30;
          _ok._0;
        } else {
          return _bind$30;
        }
        const _bind$31 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$4, "applyTaskCsvRowEdit", []);
        if (_bind$31.$tag === 1) {
          const _ok = _bind$31;
          _ok._0;
        } else {
          return _bind$31;
        }
        const _bind$32 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$4, "selectTaskCsvRow", [0]);
        if (_bind$32.$tag === 1) {
          const _ok = _bind$32;
          _ok._0;
        } else {
          return _bind$32;
        }
        const v_corrected$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$4, "state"), "csv"), "inspected"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "brief");
        const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
        const _bind$33 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$4, "beginTaskCsvRowEdit", [0]);
        let _tmp$25;
        if (_bind$33.$tag === 1) {
          const _ok = _bind$33;
          _tmp$25 = _ok._0;
        } else {
          return _bind$33;
        }
        const _bind$34 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$24, "equal", [_tmp$25, true]);
        if (_bind$34.$tag === 1) {
          const _ok = _bind$34;
          _ok._0;
        } else {
          return _bind$34;
        }
        const _p$7 = "topic";
        const _p$8 = "Unapplied change";
        const _bind$35 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$4, "editTaskCsvRowInput", [_p$7, _p$8]);
        if (_bind$35.$tag === 1) {
          const _ok = _bind$35;
          _ok._0;
        } else {
          return _bind$35;
        }
        const _bind$36 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$4, "state"), "csv"), "selected"), _M0FP36vectie14moondesk_2dweb6bridge11null__value]);
        if (_bind$36.$tag === 1) {
          const _ok = _bind$36;
          _ok._0;
        } else {
          return _bind$36;
        }
        const _arg$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
        const _bind$37 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$4, "prepareTaskCsvRow", []);
        let _tmp$26;
        if (_bind$37.$tag === 1) {
          const _ok = _bind$37;
          _tmp$26 = _ok._0;
        } else {
          return _bind$37;
        }
        const _bind$38 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$26, (_cont_param$5) => {
          let _err;
          _L$2: {
            const _bind$39 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS861(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS13398State__2(_cont_param$5, bindings$4, v_h$4, _cont_param$4, v_corrected$3, _cont$3, _err_cont$3, _arg$6));
            let _tmp$27;
            if (_bind$39.$tag === 1) {
              const _ok = _bind$39;
              _tmp$27 = _ok._0;
            } else {
              const _err$2 = _bind$39;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$28 = _tmp$27;
            if (_tmp$28.$tag === 1) {
              const _Some = _tmp$28;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$27;
        if (_bind$38.$tag === 1) {
          const _ok = _bind$38;
          _tmp$27 = _ok._0;
        } else {
          return _bind$38;
        }
        const _tmp$28 = _tmp$27;
        if (_tmp$28.$tag === 1) {
          const _Some = _tmp$28;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS13398State__2(_payload, bindings$4, v_h$4, _cont_param$4, v_corrected$3, _cont$3, _err_cont$3, _arg$6);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS862(_cont, _state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_c = _State_0._2;
        const bindings = _State_0._1;
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$2 = "topic";
        const _p$3 = "x";
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_p$3, "repeat", [4001]);
        let _tmp$4;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$4 = _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "editTaskCsvRowInput", [_p$2, _tmp$4]);
        let _tmp$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$5 = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "equal", [_tmp$5, false]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$4 = "constructor";
        const _p$5 = "bad";
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "editTaskCsvRowInput", [_p$4, _p$5]);
        let _tmp$7;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$7 = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "equal", [_tmp$7, false]);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _p$6 = "topic";
        const _p$7 = "Recovered";
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "editTaskCsvRowInput", [_p$6, _p$7]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "applyTaskCsvRowEdit", []);
        let _tmp$9;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$9 = _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$8, "equal", [_tmp$9, true]);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "resetTaskCsvRow", [1]);
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "inspectTaskCsv", []);
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c, "state"), "csv"), "inspected"), _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "errors");
        const _p$8 = " ";
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$11, "join", [_p$8]);
        let _tmp$12;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$12 = _ok._0;
        } else {
          return _bind$13;
        }
        const _tmp$13 = _tmp$12;
        const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$9 = "Enter topic";
        const _p$10 = "";
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$10, "match", [_tmp$13, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$14, [_p$9, _p$10])]);
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _ok._0;
        } else {
          return _bind$14;
        }
        const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c, "state"), "csv"), "rows"), _M0FP36vectie14moondesk_2dweb6bridge4text(2)), "cells");
        const _p$11 = "Extra";
        const _p$12 = "Reader";
        const _p$13 = "secret";
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$15, "deepEqual", [_tmp$16, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$11, _p$12, _p$13])]);
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _ok._0;
        } else {
          return _bind$15;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$for_1 = _state$2;
        const _err_cont = _$42$for_1._5;
        const _bind$16 = _$42$for_1._4;
        const _bind$17 = _$42$for_1._3;
        const v_c$2 = _$42$for_1._2;
        const bindings$2 = _$42$for_1._1;
        const _ = _$42$for_1._0;
        if (_ < _bind$17) {
          const item_22107 = _bind$16[_];
          const _p$14 = "topic";
          const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$2, "editTaskCsvRowInput", [_p$14, item_22107]);
          if (_bind$18.$tag === 1) {
            const _ok = _bind$18;
            _ok._0;
          } else {
            return _bind$18;
          }
          const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
          const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$2, "applyTaskCsvRowEdit", []);
          let _tmp$18;
          if (_bind$19.$tag === 1) {
            const _ok = _bind$19;
            _tmp$18 = _ok._0;
          } else {
            return _bind$19;
          }
          const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$17, "equal", [_tmp$18, false]);
          if (_bind$20.$tag === 1) {
            const _ok = _bind$20;
            _ok._0;
          } else {
            return _bind$20;
          }
          const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$2, "state"), "csv"), "editor"), "values"), "topic"), item_22107]);
          if (_bind$21.$tag === 1) {
            const _ok = _bind$21;
            _ok._0;
          } else {
            return _bind$21;
          }
          const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$2, "state"), "csv"), "corrections"), _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0))]);
          if (_bind$22.$tag === 1) {
            const _ok = _bind$22;
            _ok._0;
          } else {
            return _bind$22;
          }
          const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
          const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$2, "state"), "csv"), "rows"), _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "cells"), _M0FP36vectie14moondesk_2dweb6bridge4text(0));
          const _p$15 = "";
          const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$19, "equal", [_tmp$20, _p$15]);
          if (_bind$23.$tag === 1) {
            const _ok = _bind$23;
            _ok._0;
          } else {
            return _bind$23;
          }
          const _arg = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
          const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$2, "prepareTaskCsvRow", []);
          let _tmp$21;
          if (_bind$24.$tag === 1) {
            const _ok = _bind$24;
            _tmp$21 = _ok._0;
          } else {
            return _bind$24;
          }
          const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$21, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$26 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS862(_cont, new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14048State__2(_cont_param, bindings$2, v_c$2, _, _bind$17, _bind$16, _err_cont, _arg));
              let _tmp$22;
              if (_bind$26.$tag === 1) {
                const _ok = _bind$26;
                _tmp$22 = _ok._0;
              } else {
                const _err$2 = _bind$26;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$23 = _tmp$22;
              if (_tmp$23.$tag === 1) {
                const _Some = _tmp$23;
                const _payload = _Some._0;
                _cont(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont(_err);
          }, _err_cont);
          let _tmp$22;
          if (_bind$25.$tag === 1) {
            const _ok = _bind$25;
            _tmp$22 = _ok._0;
          } else {
            return _bind$25;
          }
          const _tmp$23 = _tmp$22;
          if (_tmp$23.$tag === 1) {
            const _Some = _tmp$23;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14048State__2(_payload, bindings$2, v_c$2, _, _bind$17, _bind$16, _err_cont, _arg);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14048State__0(undefined, bindings$2, v_c$2);
          continue _L;
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _arg = _State_2._7;
        const _err_cont$2 = _State_2._6;
        const _bind$18 = _State_2._5;
        const _bind$19 = _State_2._4;
        const _$2 = _State_2._3;
        const v_c$3 = _State_2._2;
        const bindings$3 = _State_2._1;
        const _cont_param = _State_2._0;
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg, "equal", [_cont_param, false]);
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _ok._0;
        } else {
          return _bind$20;
        }
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14049_2afor__1(_$2 + 1 | 0, bindings$3, v_c$3, _bind$19, _bind$18, _err_cont$2);
        continue _L;
      }
      default: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._2;
        const bindings$4 = _State_3._1;
        const _cont_param$2 = _State_3._0;
        const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$2, "beginTaskCsvRowEdit", [2]);
        let _tmp$18;
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _tmp$18 = _ok._0;
        } else {
          return _bind$21;
        }
        const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$17, "equal", [_tmp$18, false]);
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _ok._0;
        } else {
          return _bind$22;
        }
        const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
        const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$2, "state"), "status");
        const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$14 = "different number of cells";
        const _p$15 = "";
        const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$19, "match", [_tmp$20, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$21, [_p$14, _p$15])]);
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _ok._0;
        } else {
          return _bind$23;
        }
        const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
        const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$2, "beginTaskCsvRowEdit", [3]);
        let _tmp$23;
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _tmp$23 = _ok._0;
        } else {
          return _bind$24;
        }
        const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$22, "equal", [_tmp$23, false]);
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _ok._0;
        } else {
          return _bind$25;
        }
        const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
        const _bind$26 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$2, "beginTaskCsvRowEdit", [1]);
        let _tmp$25;
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _tmp$25 = _ok._0;
        } else {
          return _bind$26;
        }
        const _bind$27 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$24, "equal", [_tmp$25, true]);
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          _ok._0;
        } else {
          return _bind$27;
        }
        const _p$16 = " ";
        const _p$17 = "\u0000";
        const _bind$28 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$16, _p$17]));
        const _bind$29 = _bind$28.len;
        const _bind$30 = _bind$28.buf;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14049_2afor__1(0, bindings$4, _cont_param$2, _bind$29, _bind$30, _err_cont$3);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS863(_state) {
  const _State_0 = _state;
  const v_copy = _State_0._2;
  const bindings = _State_0._1;
  const _cont_param = _State_0._0;
  const _p$2 = "topic";
  const _p$3 = "Manual";
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "editTaskInput", [_p$2, _p$3]);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  const _p$4 = "audience";
  const _p$5 = "Reader";
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "editTaskInput", [_p$4, _p$5]);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "previewTask", []);
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _ok._0;
  } else {
    return _bind$5;
  }
  const v_manual = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "state"), "taskPreview");
  const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "beginTaskCsvRowEdit", [0]);
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _ok._0;
  } else {
    return _bind$6;
  }
  const _p$6 = "topic";
  const _p$7 = "Edited row";
  const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "editTaskCsvRowInput", [_p$6, _p$7]);
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _ok._0;
  } else {
    return _bind$7;
  }
  const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "applyTaskCsvRowEdit", []);
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    _ok._0;
  } else {
    return _bind$8;
  }
  const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_copy, [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "state"), "csv"), "inspected")]);
  let v_rows;
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    v_rows = _ok._0;
  } else {
    return _bind$9;
  }
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _p$8 = "topic";
  const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "mapTaskCsv", [_p$8, 1]);
  let _tmp$3;
  if (_bind$10.$tag === 1) {
    const _ok = _bind$10;
    _tmp$3 = _ok._0;
  } else {
    return _bind$10;
  }
  const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$2, "equal", [_tmp$3, false]);
  if (_bind$11.$tag === 1) {
    const _ok = _bind$11;
    _ok._0;
  } else {
    return _bind$11;
  }
  const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "state"), "csv"), "mapping"), "topic"), 0]);
  if (_bind$12.$tag === 1) {
    const _ok = _bind$12;
    _ok._0;
  } else {
    return _bind$12;
  }
  const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "state"), "csv"), "inspected"), v_rows]);
  if (_bind$13.$tag === 1) {
    const _ok = _bind$13;
    _ok._0;
  } else {
    return _bind$13;
  }
  const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "state"), "status");
  const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
  const _p$9 = "reset row corrections";
  const _p$10 = "";
  const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$4, "match", [_tmp$5, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$6, [_p$9, _p$10])]);
  if (_bind$14.$tag === 1) {
    const _ok = _bind$14;
    _ok._0;
  } else {
    return _bind$14;
  }
  const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "selectTaskCsvRow", [1]);
  if (_bind$15.$tag === 1) {
    const _ok = _bind$15;
    _ok._0;
  } else {
    return _bind$15;
  }
  const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "state"), "csv"), "inspected"), _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "brief");
  const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
  const _p$11 = "Edited row";
  const _p$12 = "";
  const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$7, "doesNotMatch", [_tmp$8, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$9, [_p$11, _p$12])]);
  if (_bind$16.$tag === 1) {
    const _ok = _bind$16;
    _ok._0;
  } else {
    return _bind$16;
  }
  const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "selectTaskCsvRow", [0]);
  if (_bind$17.$tag === 1) {
    const _ok = _bind$17;
    _ok._0;
  } else {
    return _bind$17;
  }
  const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "state"), "csv"), "inspected"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "brief");
  const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
  const _p$13 = "Edited row";
  const _p$14 = "";
  const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$10, "match", [_tmp$11, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$12, [_p$13, _p$14])]);
  if (_bind$18.$tag === 1) {
    const _ok = _bind$18;
    _ok._0;
  } else {
    return _bind$18;
  }
  const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "state"), "taskPreview"), v_manual]);
  if (_bind$19.$tag === 1) {
    const _ok = _bind$19;
    _ok._0;
  } else {
    return _bind$19;
  }
  const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "resetTaskCsvCorrections", []);
  if (_bind$20.$tag === 1) {
    const _ok = _bind$20;
    _ok._0;
  } else {
    return _bind$20;
  }
  const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "state"), "csv"), "selected"), _M0FP36vectie14moondesk_2dweb6bridge11null__value]);
  if (_bind$21.$tag === 1) {
    const _ok = _bind$21;
    _ok._0;
  } else {
    return _bind$21;
  }
  const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "state"), "csv"), "inspected"), "length"), 0]);
  if (_bind$22.$tag === 1) {
    const _ok = _bind$22;
    _ok._0;
  } else {
    return _bind$22;
  }
  const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _p$15 = "topic";
  const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "mapTaskCsv", [_p$15, 1]);
  let _tmp$14;
  if (_bind$23.$tag === 1) {
    const _ok = _bind$23;
    _tmp$14 = _ok._0;
  } else {
    return _bind$23;
  }
  const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$13, "equal", [_tmp$14, true]);
  if (_bind$24.$tag === 1) {
    const _ok = _bind$24;
    _ok._0;
  } else {
    return _bind$24;
  }
  const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "inspectTaskCsv", []);
  if (_bind$25.$tag === 1) {
    const _ok = _bind$25;
    _ok._0;
  } else {
    return _bind$25;
  }
  const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "state"), "csv"), "inspected"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "values"), "topic");
  const _p$16 = "Founder";
  const _bind$26 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$15, "equal", [_tmp$16, _p$16]);
  if (_bind$26.$tag === 1) {
    const _ok = _bind$26;
    _ok._0;
  } else {
    return _bind$26;
  }
  const _bind$27 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "state"), "csv"), "inspected"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "corrected"), _M0FP36vectie14moondesk_2dweb6bridge4list([])]);
  if (_bind$27.$tag === 1) {
    const _ok = _bind$27;
    _ok._0;
  } else {
    return _bind$27;
  }
  const _bind$28 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "state"), "taskPreview"), v_manual]);
  if (_bind$28.$tag === 1) {
    const _ok = _bind$28;
    _ok._0;
  } else {
    return _bind$28;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS864(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_reload = _State_0._3;
        const v_preset = _State_0._2;
        const bindings = _State_0._1;
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_reload, "controller"), "reopen", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_preset.val, "id")]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_reload, "controller"), "state"), "csv"), _M0FP36vectie14moondesk_2dweb6bridge11null__value]);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._6;
        const _cont = _State_1._5;
        const v_h = _State_1._4;
        const v_harness = _State_1._3;
        const v_preset$2 = _State_1._2;
        const bindings$2 = _State_1._1;
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_harness.val, [_M0FP36vectie14moondesk_2dweb6bridge4list([v_preset$2.val]), _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "storage", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "storage") }], 1))]);
        let v_reload$2;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          v_reload$2 = _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_reload$2, "controller"), "open", []);
        let _tmp$3;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$3 = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$3, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$8 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS864(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14638State__0(_cont_param, bindings$2, v_preset$2, v_reload$2));
            let _tmp$4;
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              _tmp$4 = _ok._0;
            } else {
              const _err$2 = _bind$8;
              _err = _err$2._0;
              break _L$2;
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
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$4 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$5 = _tmp$4;
        if (_tmp$5.$tag === 1) {
          const _Some = _tmp$5;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14638State__0(_payload, bindings$2, v_preset$2, v_reload$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _$42$for_2 = _state$2;
        const _err_cont$2 = _$42$for_2._10;
        const _cont$2 = _$42$for_2._9;
        const _bind$8 = _$42$for_2._8;
        const _bind$9 = _$42$for_2._7;
        const v_h$2 = _$42$for_2._6;
        const v_imported = _$42$for_2._5;
        const v_harness$2 = _$42$for_2._4;
        const v_csv_file = _$42$for_2._3;
        const v_preset$3 = _$42$for_2._2;
        const bindings$3 = _$42$for_2._1;
        const _ = _$42$for_2._0;
        if (_ < _bind$9) {
          const item_25036 = _bind$8[_];
          const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_harness$2.val, []);
          let v_next;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            v_next = _ok._0;
          } else {
            return _bind$10;
          }
          const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_imported.val, [v_next]);
          let _tmp$6;
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _tmp$6 = _ok._0;
          } else {
            return _bind$11;
          }
          const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$6, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$13 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS864(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14638State__6(_cont_param, bindings$3, v_preset$3, v_csv_file, v_harness$2, v_imported, v_h$2, item_25036, _, _bind$9, _bind$8, _cont$2, _err_cont$2));
              let _tmp$7;
              if (_bind$13.$tag === 1) {
                const _ok = _bind$13;
                _tmp$7 = _ok._0;
              } else {
                const _err$2 = _bind$13;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$8 = _tmp$7;
              if (_tmp$8.$tag === 1) {
                const _Some = _tmp$8;
                const _payload = _Some._0;
                _cont$2(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$2(_err);
          }, _err_cont$2);
          let _tmp$7;
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _tmp$7 = _ok._0;
          } else {
            return _bind$12;
          }
          const _tmp$8 = _tmp$7;
          if (_tmp$8.$tag === 1) {
            const _Some = _tmp$8;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14638State__6(_payload, bindings$3, v_preset$3, v_csv_file, v_harness$2, v_imported, v_h$2, item_25036, _, _bind$9, _bind$8, _cont$2, _err_cont$2);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14638State__1(undefined, bindings$3, v_preset$3, v_harness$2, v_h$2, _cont$2, _err_cont$2);
          continue _L;
        }
      }
      case 3: {
        const _$42$continue$47$246 = _state$2;
        const _err_cont$3 = _$42$continue$47$246._10;
        const _cont$3 = _$42$continue$47$246._9;
        const _bind$10 = _$42$continue$47$246._8;
        const _bind$11 = _$42$continue$47$246._7;
        const _$2 = _$42$continue$47$246._6;
        const v_h$3 = _$42$continue$47$246._5;
        const v_imported$2 = _$42$continue$47$246._4;
        const v_harness$3 = _$42$continue$47$246._3;
        const v_csv_file$2 = _$42$continue$47$246._2;
        const v_preset$4 = _$42$continue$47$246._1;
        const bindings$4 = _$42$continue$47$246._0;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14639_2afor__2(_$2 + 1 | 0, bindings$4, v_preset$4, v_csv_file$2, v_harness$3, v_imported$2, v_h$3, _bind$11, _bind$10, _cont$3, _err_cont$3);
        continue _L;
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._12;
        const _cont$4 = _State_4._11;
        const _bind$12 = _State_4._10;
        const _bind$13 = _State_4._9;
        const _$3 = _State_4._8;
        const v_d = _State_4._7;
        const v_h$4 = _State_4._6;
        const v_imported$3 = _State_4._5;
        const v_harness$4 = _State_4._4;
        const v_csv_file$3 = _State_4._3;
        const v_preset$5 = _State_4._2;
        const bindings$5 = _State_4._1;
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_d, "state"), "csv"), _M0FP36vectie14moondesk_2dweb6bridge11null__value]);
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _ok._0;
        } else {
          return _bind$14;
        }
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS146317_2acontinue_2f246(bindings$5, v_preset$5, v_csv_file$3, v_harness$4, v_imported$3, v_h$4, _$3, _bind$13, _bind$12, _cont$4, _err_cont$4);
        continue _L;
      }
      case 5: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._12;
        const _cont$5 = _State_5._11;
        const _bind$15 = _State_5._10;
        const _bind$16 = _State_5._9;
        const _$4 = _State_5._8;
        const v_d$2 = _State_5._7;
        const v_h$5 = _State_5._6;
        const v_imported$4 = _State_5._5;
        const v_harness$5 = _State_5._4;
        const v_csv_file$4 = _State_5._3;
        const v_preset$6 = _State_5._2;
        const bindings$6 = _State_5._1;
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$6, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_d$2, "state"), "csv"), "corrections"), _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0))]);
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _ok._0;
        } else {
          return _bind$17;
        }
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$6, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_d$2, "state"), "csv"), "editor"), _M0FP36vectie14moondesk_2dweb6bridge11null__value]);
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _ok._0;
        } else {
          return _bind$18;
        }
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS146317_2acontinue_2f246(bindings$6, v_preset$6, v_csv_file$4, v_harness$5, v_imported$4, v_h$5, _$4, _bind$16, _bind$15, _cont$5, _err_cont$5);
        continue _L;
      }
      case 6: {
        const _State_6 = _state$2;
        const _err_cont$6 = _State_6._12;
        const _cont$6 = _State_6._11;
        const _bind$19 = _State_6._10;
        const _bind$20 = _State_6._9;
        const _$5 = _State_6._8;
        const v_action = _State_6._7;
        const v_h$6 = _State_6._6;
        const v_imported$5 = _State_6._5;
        const v_harness$6 = _State_6._4;
        const v_csv_file$5 = _State_6._3;
        const v_preset$7 = _State_6._2;
        const bindings$7 = _State_6._1;
        const _cont_param = _State_6._0;
        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "beginTaskCsvRowEdit", [0]);
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _ok._0;
        } else {
          return _bind$21;
        }
        const _p$2 = "topic";
        const _p$3 = "Unsaved";
        const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "editTaskCsvRowInput", [_p$2, _p$3]);
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _ok._0;
        } else {
          return _bind$22;
        }
        const _p$4 = "reopen";
        const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_action, _p$4);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$5)) {
          const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "reopen", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_preset$7.val, "id")]);
          if (_bind$23.$tag === 1) {
            const _ok = _bind$23;
            _ok._0;
          } else {
            return _bind$23;
          }
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14638State__4(undefined, bindings$7, v_preset$7, v_csv_file$5, v_harness$6, v_imported$5, v_h$6, _cont_param, _$5, _bind$20, _bind$19, _cont$6, _err_cont$6);
          continue _L;
        } else {
          const _p$6 = "importTaskCsv";
          const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_action, _p$6);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$7)) {
            const _tmp$6 = v_csv_file$5.val;
            const _p$8 = "Subject,Reader\nFresh,Owner";
            const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$6, [_p$8]);
            let _tmp$7;
            if (_bind$23.$tag === 1) {
              const _ok = _bind$23;
              _tmp$7 = _ok._0;
            } else {
              return _bind$23;
            }
            const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "importTaskCsv", [_tmp$7]);
            let _tmp$8;
            if (_bind$24.$tag === 1) {
              const _ok = _bind$24;
              _tmp$8 = _ok._0;
            } else {
              return _bind$24;
            }
            const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$8, (_cont_param$2) => {
              let _err;
              _L$2: {
                const _bind$26 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS864(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14638State__5(_cont_param$2, bindings$7, v_preset$7, v_csv_file$5, v_harness$6, v_imported$5, v_h$6, _cont_param, _$5, _bind$20, _bind$19, _cont$6, _err_cont$6));
                let _tmp$9;
                if (_bind$26.$tag === 1) {
                  const _ok = _bind$26;
                  _tmp$9 = _ok._0;
                } else {
                  const _err$2 = _bind$26;
                  _err = _err$2._0;
                  break _L$2;
                }
                const _tmp$10 = _tmp$9;
                if (_tmp$10.$tag === 1) {
                  const _Some = _tmp$10;
                  const _payload = _Some._0;
                  _cont$6(_payload);
                  return;
                } else {
                  return;
                }
              }
              _err_cont$6(_err);
            }, _err_cont$6);
            let _tmp$9;
            if (_bind$25.$tag === 1) {
              const _ok = _bind$25;
              _tmp$9 = _ok._0;
            } else {
              return _bind$25;
            }
            const _tmp$10 = _tmp$9;
            if (_tmp$10.$tag === 1) {
              const _Some = _tmp$10;
              const _payload = _Some._0;
              _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14638State__5(_payload, bindings$7, v_preset$7, v_csv_file$5, v_harness$6, v_imported$5, v_h$6, _cont_param, _$5, _bind$20, _bind$19, _cont$6, _err_cont$6);
              continue _L;
            } else {
              return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
            }
          } else {
            const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, _M0FP36vectie14moondesk_2dweb6bridge4text(v_action), []);
            if (_bind$23.$tag === 1) {
              const _ok = _bind$23;
              _ok._0;
            } else {
              return _bind$23;
            }
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14638State__4(undefined, bindings$7, v_preset$7, v_csv_file$5, v_harness$6, v_imported$5, v_h$6, _cont_param, _$5, _bind$20, _bind$19, _cont$6, _err_cont$6);
            continue _L;
          }
        }
      }
      case 7: {
        const _State_7 = _state$2;
        const _arg = _State_7._10;
        const _err_cont$7 = _State_7._9;
        const _cont$7 = _State_7._8;
        const v_c = _State_7._7;
        const v_h$7 = _State_7._6;
        const v_imported$6 = _State_7._5;
        const v_harness$7 = _State_7._4;
        const v_csv_file$6 = _State_7._3;
        const v_preset$8 = _State_7._2;
        const bindings$8 = _State_7._1;
        const _cont_param$2 = _State_7._0;
        const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg, "equal", [_cont_param$2, false]);
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _ok._0;
        } else {
          return _bind$23;
        }
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$8, "assert");
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c, "state"), "csv"), "editor"), "values"), "topic");
        const _p$6 = "Pending";
        const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "equal", [_tmp$7, _p$6]);
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _ok._0;
        } else {
          return _bind$24;
        }
        const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "cancelTaskCsvRowEdit", []);
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _ok._0;
        } else {
          return _bind$25;
        }
        const _bind$26 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "beginTaskCsvRowEdit", [0]);
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _ok._0;
        } else {
          return _bind$26;
        }
        const _p$7 = "topic";
        const _p$8 = "001.00";
        const _bind$27 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "editTaskCsvRowInput", [_p$7, _p$8]);
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          _ok._0;
        } else {
          return _bind$27;
        }
        const _bind$28 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "applyTaskCsvRowEdit", []);
        if (_bind$28.$tag === 1) {
          const _ok = _bind$28;
          _ok._0;
        } else {
          return _bind$28;
        }
        const _bind$29 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$8, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c, "state"), "csv"), "corrections"), _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0))]);
        if (_bind$29.$tag === 1) {
          const _ok = _bind$29;
          _ok._0;
        } else {
          return _bind$29;
        }
        const _bind$30 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$8, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c, "state"), "csv"), "inspected"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "corrected"), _M0FP36vectie14moondesk_2dweb6bridge4list([])]);
        if (_bind$30.$tag === 1) {
          const _ok = _bind$30;
          _ok._0;
        } else {
          return _bind$30;
        }
        const _p$9 = "reopen";
        const _p$10 = "revise";
        const _p$11 = "newDraft";
        const _p$12 = "clearTaskCsv";
        const _p$13 = "importTaskCsv";
        const _bind$31 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$9, _p$10, _p$11, _p$12, _p$13]));
        const _bind$32 = _bind$31.len;
        const _bind$33 = _bind$31.buf;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14639_2afor__2(0, bindings$8, v_preset$8, v_csv_file$6, v_harness$7, v_imported$6, v_h$7, _bind$32, _bind$33, _cont$7, _err_cont$7);
        continue _L;
      }
      case 8: {
        const _State_8 = _state$2;
        const _err_cont$8 = _State_8._9;
        const _cont$8 = _State_8._8;
        const v_c$2 = _State_8._7;
        const v_h$8 = _State_8._6;
        const v_imported$7 = _State_8._5;
        const v_harness$8 = _State_8._4;
        const v_csv_file$7 = _State_8._3;
        const v_preset$9 = _State_8._2;
        const bindings$9 = _State_8._1;
        const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$9, "assert");
        const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$2, "state"), "csv"), "editor"), "values"), "topic");
        const _p$14 = "Pending";
        const _bind$34 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$8, "equal", [_tmp$9, _p$14]);
        if (_bind$34.$tag === 1) {
          const _ok = _bind$34;
          _ok._0;
        } else {
          return _bind$34;
        }
        const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$9, "assert");
        const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$2, "state"), "csv"), "corrections"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "topic");
        const _p$15 = "Applied";
        const _bind$35 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$10, "equal", [_tmp$11, _p$15]);
        if (_bind$35.$tag === 1) {
          const _ok = _bind$35;
          _ok._0;
        } else {
          return _bind$35;
        }
        const _arg$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$9, "assert");
        const _tmp$12 = v_csv_file$7.val;
        const _p$16 = "invalid";
        const _bind$36 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$12, [_p$16]);
        let _tmp$13;
        if (_bind$36.$tag === 1) {
          const _ok = _bind$36;
          _tmp$13 = _ok._0;
        } else {
          return _bind$36;
        }
        const _bind$37 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$2, "importTaskCsv", [_tmp$13]);
        let _tmp$14;
        if (_bind$37.$tag === 1) {
          const _ok = _bind$37;
          _tmp$14 = _ok._0;
        } else {
          return _bind$37;
        }
        const _bind$38 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$14, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$39 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS864(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14638State__7(_cont_param$3, bindings$9, v_preset$9, v_csv_file$7, v_harness$8, v_imported$7, v_h$8, v_c$2, _cont$8, _err_cont$8, _arg$2));
            let _tmp$15;
            if (_bind$39.$tag === 1) {
              const _ok = _bind$39;
              _tmp$15 = _ok._0;
            } else {
              const _err$2 = _bind$39;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$16 = _tmp$15;
            if (_tmp$16.$tag === 1) {
              const _Some = _tmp$16;
              const _payload = _Some._0;
              _cont$8(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$8(_err);
        }, _err_cont$8);
        let _tmp$15;
        if (_bind$38.$tag === 1) {
          const _ok = _bind$38;
          _tmp$15 = _ok._0;
        } else {
          return _bind$38;
        }
        const _tmp$16 = _tmp$15;
        if (_tmp$16.$tag === 1) {
          const _Some = _tmp$16;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14638State__7(_payload, bindings$9, v_preset$9, v_csv_file$7, v_harness$8, v_imported$7, v_h$8, v_c$2, _cont$8, _err_cont$8, _arg$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_9 = _state$2;
        const _err_cont$9 = _State_9._8;
        const _cont$9 = _State_9._7;
        const v_h$9 = _State_9._6;
        const v_imported$8 = _State_9._5;
        const v_harness$9 = _State_9._4;
        const v_csv_file$8 = _State_9._3;
        const v_preset$10 = _State_9._2;
        const bindings$10 = _State_9._1;
        const _cont_param$3 = _State_9._0;
        const _bind$39 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$3, "beginTaskCsvRowEdit", [0]);
        if (_bind$39.$tag === 1) {
          const _ok = _bind$39;
          _ok._0;
        } else {
          return _bind$39;
        }
        const _p$17 = "topic";
        const _p$18 = "Applied";
        const _bind$40 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$3, "editTaskCsvRowInput", [_p$17, _p$18]);
        if (_bind$40.$tag === 1) {
          const _ok = _bind$40;
          _ok._0;
        } else {
          return _bind$40;
        }
        const _bind$41 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$3, "applyTaskCsvRowEdit", []);
        if (_bind$41.$tag === 1) {
          const _ok = _bind$41;
          _ok._0;
        } else {
          return _bind$41;
        }
        const _bind$42 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$3, "beginTaskCsvRowEdit", [1]);
        if (_bind$42.$tag === 1) {
          const _ok = _bind$42;
          _ok._0;
        } else {
          return _bind$42;
        }
        const _p$19 = "topic";
        const _p$20 = "Pending";
        const _bind$43 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$3, "editTaskCsvRowInput", [_p$19, _p$20]);
        if (_bind$43.$tag === 1) {
          const _ok = _bind$43;
          _ok._0;
        } else {
          return _bind$43;
        }
        const _bind$44 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$3, "close", []);
        if (_bind$44.$tag === 1) {
          const _ok = _bind$44;
          _ok._0;
        } else {
          return _bind$44;
        }
        const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$10, "assert");
        const _p$21 = "topic";
        const _p$22 = "Closed";
        const _bind$45 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$3, "editTaskCsvRowInput", [_p$21, _p$22]);
        let _tmp$18;
        if (_bind$45.$tag === 1) {
          const _ok = _bind$45;
          _tmp$18 = _ok._0;
        } else {
          return _bind$45;
        }
        const _bind$46 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$17, "equal", [_tmp$18, false]);
        if (_bind$46.$tag === 1) {
          const _ok = _bind$46;
          _ok._0;
        } else {
          return _bind$46;
        }
        const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$10, "assert");
        const _bind$47 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$3, "applyTaskCsvRowEdit", []);
        let _tmp$20;
        if (_bind$47.$tag === 1) {
          const _ok = _bind$47;
          _tmp$20 = _ok._0;
        } else {
          return _bind$47;
        }
        const _bind$48 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$19, "equal", [_tmp$20, false]);
        if (_bind$48.$tag === 1) {
          const _ok = _bind$48;
          _ok._0;
        } else {
          return _bind$48;
        }
        const _bind$49 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$3, "open", []);
        let _tmp$21;
        if (_bind$49.$tag === 1) {
          const _ok = _bind$49;
          _tmp$21 = _ok._0;
        } else {
          return _bind$49;
        }
        const _bind$50 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$21, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$51 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS864(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14638State__8(_cont_param$4, bindings$10, v_preset$10, v_csv_file$8, v_harness$9, v_imported$8, v_h$9, _cont_param$3, _cont$9, _err_cont$9));
            let _tmp$22;
            if (_bind$51.$tag === 1) {
              const _ok = _bind$51;
              _tmp$22 = _ok._0;
            } else {
              const _err$2 = _bind$51;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$23 = _tmp$22;
            if (_tmp$23.$tag === 1) {
              const _Some = _tmp$23;
              const _payload = _Some._0;
              _cont$9(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$9(_err);
        }, _err_cont$9);
        let _tmp$22;
        if (_bind$50.$tag === 1) {
          const _ok = _bind$50;
          _tmp$22 = _ok._0;
        } else {
          return _bind$50;
        }
        const _tmp$23 = _tmp$22;
        if (_tmp$23.$tag === 1) {
          const _Some = _tmp$23;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14638State__8(_payload, bindings$10, v_preset$10, v_csv_file$8, v_harness$9, v_imported$8, v_h$9, _cont_param$3, _cont$9, _err_cont$9);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS865(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_c = _State_0._2;
        const bindings = _State_0._1;
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c, "state"), "taskFiles"), "length"), 0]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c, "state"), "csv"), "inspected"), "length"), 0]);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c, "state"), "csv"), "corrections"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "topic");
        const _p$2 = "Corrected task";
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "equal", [_tmp$4, _p$2]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "inspectTaskCsv", []);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c, "state"), "csv"), "inspected"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "brief");
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$3 = "Private task snapshot";
        const _p$4 = "";
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "doesNotMatch", [_tmp$6, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$7, [_p$3, _p$4])]);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._5;
        const _cont = _State_1._4;
        const v_c$2 = _State_1._3;
        const v_h = _State_1._2;
        const bindings$2 = _State_1._1;
        const _p$5 = "specialist-prepared";
        const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "dispatches"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), _M0FP36vectie14moondesk_2dweb6bridge4text(3))]);
        let _tmp$9;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$9 = _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$8, "stringify", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "request_id", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$9, "request_id") }], 1))]);
        let _tmp$10;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$10 = _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$2, "receive", [_p$5, _tmp$10]);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$2, "open", []);
        let _tmp$11;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$11 = _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$11, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$13 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS865(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS16228State__0(_cont_param, bindings$2, v_c$2));
            let _tmp$12;
            if (_bind$13.$tag === 1) {
              const _ok = _bind$13;
              _tmp$12 = _ok._0;
            } else {
              const _err$2 = _bind$13;
              _err = _err$2._0;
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
          _err_cont(_err);
        }, _err_cont);
        let _tmp$12;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$12 = _ok._0;
        } else {
          return _bind$12;
        }
        const _tmp$13 = _tmp$12;
        if (_tmp$13.$tag === 1) {
          const _Some = _tmp$13;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS16228State__0(_payload, bindings$2, v_c$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _arg = _State_2._8;
        const _err_cont$2 = _State_2._7;
        const _cont$2 = _State_2._6;
        const v_c$3 = _State_2._5;
        const v_h$2 = _State_2._4;
        const v_stages = _State_2._3;
        const v_preset = _State_2._2;
        const bindings$3 = _State_2._1;
        const _cont_param = _State_2._0;
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg, "equal", [_cont_param, true]);
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$3, "state"), "csv"), "inspected"), "length"), 0]);
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _ok._0;
        } else {
          return _bind$14;
        }
        const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
        const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$3, "state"), "csv"), "editor"), "values"), "topic");
        const _p$6 = "Corrected task";
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$14, "equal", [_tmp$15, _p$6]);
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _ok._0;
        } else {
          return _bind$15;
        }
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$3, "applyTaskCsvRowEdit", []);
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _ok._0;
        } else {
          return _bind$16;
        }
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$3, "selectTaskCsvRow", [0]);
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _ok._0;
        } else {
          return _bind$17;
        }
        const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
        const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$3, "state"), "csv"), "inspected"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "brief");
        const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$7 = "Private task snapshot";
        const _p$8 = "";
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$16, "match", [_tmp$17, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$18, [_p$7, _p$8])]);
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _ok._0;
        } else {
          return _bind$18;
        }
        const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
        const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$3, "state"), "csv"), "inspected"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "brief");
        const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$9 = "Stage 1: First";
        const _p$10 = "";
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$19, "match", [_tmp$20, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$21, [_p$9, _p$10])]);
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _ok._0;
        } else {
          return _bind$19;
        }
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$3, "state"), "created"), "composition"), v_stages.val]);
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _ok._0;
        } else {
          return _bind$20;
        }
        const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$3, "exportSaved", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_preset.val, "id")]);
        let _tmp$23;
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _tmp$23 = _ok._0;
        } else {
          return _bind$21;
        }
        const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$22, "stringify", [_tmp$23]);
        let v_packet;
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          v_packet = _ok._0;
        } else {
          return _bind$22;
        }
        const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
        const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$11 = "Private task snapshot|Corrected task";
        const _p$12 = "";
        const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$24, "doesNotMatch", [v_packet, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$25, [_p$11, _p$12])]);
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _ok._0;
        } else {
          return _bind$23;
        }
        const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$3, "prepareTaskCsvRow", []);
        let _tmp$26;
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _tmp$26 = _ok._0;
        } else {
          return _bind$24;
        }
        const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$26, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$26 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS865(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS16228State__1(_cont_param$2, bindings$3, v_h$2, v_c$3, _cont$2, _err_cont$2));
            let _tmp$27;
            if (_bind$26.$tag === 1) {
              const _ok = _bind$26;
              _tmp$27 = _ok._0;
            } else {
              const _err$2 = _bind$26;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$28 = _tmp$27;
            if (_tmp$28.$tag === 1) {
              const _Some = _tmp$28;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$27;
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _tmp$27 = _ok._0;
        } else {
          return _bind$25;
        }
        const _tmp$28 = _tmp$27;
        if (_tmp$28.$tag === 1) {
          const _Some = _tmp$28;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS16228State__1(_payload, bindings$3, v_h$2, v_c$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._8;
        const _cont$3 = _State_3._7;
        const v_h$3 = _State_3._6;
        const v_stages$2 = _State_3._5;
        const v_copy = _State_3._4;
        const v_csv_file = _State_3._3;
        const v_preset$2 = _State_3._2;
        const bindings$4 = _State_3._1;
        const _cont_param$2 = _State_3._0;
        const _bind$26 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_copy, [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$2, "state"), "created"), "composition")]);
        let _tmp$29;
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _tmp$29 = _ok._0;
        } else {
          return _bind$26;
        }
        v_stages$2.val = _tmp$29;
        const _bind$27 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$2, "beginTaskCsvRowEdit", [0]);
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          _ok._0;
        } else {
          return _bind$27;
        }
        const _p$13 = "topic";
        const _p$14 = "Corrected task";
        const _bind$28 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$2, "editTaskCsvRowInput", [_p$13, _p$14]);
        if (_bind$28.$tag === 1) {
          const _ok = _bind$28;
          _ok._0;
        } else {
          return _bind$28;
        }
        const _arg$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
        const _tmp$30 = v_csv_file.val;
        const _p$15 = "Private task snapshot";
        const _p$16 = "notes.txt";
        const _bind$29 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$30, [_p$15, _p$16]);
        let _tmp$31;
        if (_bind$29.$tag === 1) {
          const _ok = _bind$29;
          _tmp$31 = _ok._0;
        } else {
          return _bind$29;
        }
        const _bind$30 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$2, "addTaskFile", [_tmp$31]);
        let _tmp$32;
        if (_bind$30.$tag === 1) {
          const _ok = _bind$30;
          _tmp$32 = _ok._0;
        } else {
          return _bind$30;
        }
        const _bind$31 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$32, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$32 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS865(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS16228State__2(_cont_param$3, bindings$4, v_preset$2, v_stages$2, v_h$3, _cont_param$2, _cont$3, _err_cont$3, _arg$2));
            let _tmp$33;
            if (_bind$32.$tag === 1) {
              const _ok = _bind$32;
              _tmp$33 = _ok._0;
            } else {
              const _err$2 = _bind$32;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$34 = _tmp$33;
            if (_tmp$34.$tag === 1) {
              const _Some = _tmp$34;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$33;
        if (_bind$31.$tag === 1) {
          const _ok = _bind$31;
          _tmp$33 = _ok._0;
        } else {
          return _bind$31;
        }
        const _tmp$34 = _tmp$33;
        if (_tmp$34.$tag === 1) {
          const _Some = _tmp$34;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS16228State__2(_payload, bindings$4, v_preset$2, v_stages$2, v_h$3, _cont_param$2, _cont$3, _err_cont$3, _arg$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS866(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_h = _State_0._2;
        const bindings = _State_0._1;
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "dispatches"), _M0FP36vectie14moondesk_2dweb6bridge4text(1)), _M0FP36vectie14moondesk_2dweb6bridge4text(2));
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$2 = "Revised after rejection";
        const _p$3 = "";
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "match", [_tmp$4, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$2, _p$3])]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._5;
        const _cont = _State_1._4;
        const v_c = _State_1._3;
        const v_h$2 = _State_1._2;
        const bindings$2 = _State_1._1;
        const _p$4 = "specialist-error";
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$2, "dispatches"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), _M0FP36vectie14moondesk_2dweb6bridge4text(3))]);
        let _tmp$7;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$7 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$8 = { _0: "request_id", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$7, "request_id") };
        const _p$5 = "Unsent draft exists.";
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "stringify", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, { _0: "message", _1: _p$5 }], 2))]);
        let _tmp$9;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$9 = _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "receive", [_p$4, _tmp$9]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c, "state"), "csv"), "selected"), 0]);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c, "state"), "status");
        const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$6 = "Unsent draft";
        const _p$7 = "";
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$10, "match", [_tmp$11, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$12, [_p$6, _p$7])]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "beginTaskCsvRowEdit", [0]);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _p$8 = "topic";
        const _p$9 = "Revised after rejection";
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "editTaskCsvRowInput", [_p$8, _p$9]);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "applyTaskCsvRowEdit", []);
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "selectTaskCsvRow", [0]);
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "prepareTaskCsvRow", []);
        let _tmp$13;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$13 = _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$13, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$15 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS866(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS16878State__0(_cont_param, bindings$2, v_h$2));
            let _tmp$14;
            if (_bind$15.$tag === 1) {
              const _ok = _bind$15;
              _tmp$14 = _ok._0;
            } else {
              const _err$2 = _bind$15;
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
        let _tmp$14;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$14 = _ok._0;
        } else {
          return _bind$14;
        }
        const _tmp$15 = _tmp$14;
        if (_tmp$15.$tag === 1) {
          const _Some = _tmp$15;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS16878State__0(_payload, bindings$2, v_h$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _arg = _State_2._7;
        const _err_cont$2 = _State_2._6;
        const _cont$2 = _State_2._5;
        const v_c$2 = _State_2._4;
        const v_h$3 = _State_2._3;
        const v_agent = _State_2._2;
        const bindings$3 = _State_2._1;
        const _cont_param = _State_2._0;
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg, "equal", [_cont_param, false]);
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _ok._0;
        } else {
          return _bind$15;
        }
        const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
        const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$2, "state"), "csv"), "corrections"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "topic");
        const _p$10 = "Not reviewed";
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$16, "equal", [_tmp$17, _p$10]);
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _ok._0;
        } else {
          return _bind$16;
        }
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$3, "dispatches"), "length"), 0]);
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _ok._0;
        } else {
          return _bind$17;
        }
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h$3, "setAgents", [_M0FP36vectie14moondesk_2dweb6bridge4list([v_agent.val])]);
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _ok._0;
        } else {
          return _bind$18;
        }
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$2, "prepareTaskCsvRow", []);
        let _tmp$18;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _tmp$18 = _ok._0;
        } else {
          return _bind$19;
        }
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$18, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$21 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS866(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS16878State__1(_cont_param$2, bindings$3, v_h$3, v_c$2, _cont$2, _err_cont$2));
            let _tmp$19;
            if (_bind$21.$tag === 1) {
              const _ok = _bind$21;
              _tmp$19 = _ok._0;
            } else {
              const _err$2 = _bind$21;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$20 = _tmp$19;
            if (_tmp$20.$tag === 1) {
              const _Some = _tmp$20;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$19;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _tmp$19 = _ok._0;
        } else {
          return _bind$20;
        }
        const _tmp$20 = _tmp$19;
        if (_tmp$20.$tag === 1) {
          const _Some = _tmp$20;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS16878State__1(_payload, bindings$3, v_h$3, v_c$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _arg$2 = _State_3._7;
        const _err_cont$3 = _State_3._6;
        const _cont$3 = _State_3._5;
        const v_c$3 = _State_3._4;
        const v_h$4 = _State_3._3;
        const v_agent$2 = _State_3._2;
        const bindings$4 = _State_3._1;
        const _cont_param$2 = _State_3._0;
        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$2, "equal", [_cont_param$2, false]);
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _ok._0;
        } else {
          return _bind$21;
        }
        const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$4, "dispatches"), "length"), 0]);
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _ok._0;
        } else {
          return _bind$22;
        }
        const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$3, "inspectTaskCsv", []);
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _ok._0;
        } else {
          return _bind$23;
        }
        const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$3, "selectTaskCsvRow", [0]);
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _ok._0;
        } else {
          return _bind$24;
        }
        const object_27849 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_27849, v_agent$2.val]);
        const _p$11 = "2.0.0";
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_27849, "version", _p$11);
        const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_h$4, "setAgents", [_M0FP36vectie14moondesk_2dweb6bridge4list([object_27849])]);
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _ok._0;
        } else {
          return _bind$25;
        }
        const _arg$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
        const _bind$26 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$3, "prepareTaskCsvRow", []);
        let _tmp$21;
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _tmp$21 = _ok._0;
        } else {
          return _bind$26;
        }
        const _bind$27 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$21, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$28 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS866(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS16878State__2(_cont_param$3, bindings$4, v_agent$2, v_h$4, v_c$3, _cont$3, _err_cont$3, _arg$3));
            let _tmp$22;
            if (_bind$28.$tag === 1) {
              const _ok = _bind$28;
              _tmp$22 = _ok._0;
            } else {
              const _err$2 = _bind$28;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$23 = _tmp$22;
            if (_tmp$23.$tag === 1) {
              const _Some = _tmp$23;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$22;
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          _tmp$22 = _ok._0;
        } else {
          return _bind$27;
        }
        const _tmp$23 = _tmp$22;
        if (_tmp$23.$tag === 1) {
          const _Some = _tmp$23;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS16878State__2(_payload, bindings$4, v_agent$2, v_h$4, v_c$3, _cont$3, _err_cont$3, _arg$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._5;
        const _cont$4 = _State_4._4;
        const v_h$5 = _State_4._3;
        const v_agent$3 = _State_4._2;
        const bindings$5 = _State_4._1;
        const _cont_param$3 = _State_4._0;
        const _bind$28 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$3, "beginTaskCsvRowEdit", [0]);
        if (_bind$28.$tag === 1) {
          const _ok = _bind$28;
          _ok._0;
        } else {
          return _bind$28;
        }
        const _p$12 = "topic";
        const _p$13 = "Reviewed";
        const _bind$29 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$3, "editTaskCsvRowInput", [_p$12, _p$13]);
        if (_bind$29.$tag === 1) {
          const _ok = _bind$29;
          _ok._0;
        } else {
          return _bind$29;
        }
        const _bind$30 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$3, "applyTaskCsvRowEdit", []);
        if (_bind$30.$tag === 1) {
          const _ok = _bind$30;
          _ok._0;
        } else {
          return _bind$30;
        }
        const _bind$31 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$3, "selectTaskCsvRow", [0]);
        if (_bind$31.$tag === 1) {
          const _ok = _bind$31;
          _ok._0;
        } else {
          return _bind$31;
        }
        const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$3, "state"), "csv"), "corrections"), _M0FP36vectie14moondesk_2dweb6bridge4text(0));
        const _p$14 = "Not reviewed";
        _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$24, "topic", _p$14);
        const _arg$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert");
        const _bind$32 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$3, "prepareTaskCsvRow", []);
        let _tmp$25;
        if (_bind$32.$tag === 1) {
          const _ok = _bind$32;
          _tmp$25 = _ok._0;
        } else {
          return _bind$32;
        }
        const _bind$33 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$25, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$34 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS866(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS16878State__3(_cont_param$4, bindings$5, v_agent$3, v_h$5, _cont_param$3, _cont$4, _err_cont$4, _arg$4));
            let _tmp$26;
            if (_bind$34.$tag === 1) {
              const _ok = _bind$34;
              _tmp$26 = _ok._0;
            } else {
              const _err$2 = _bind$34;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$27 = _tmp$26;
            if (_tmp$27.$tag === 1) {
              const _Some = _tmp$27;
              const _payload = _Some._0;
              _cont$4(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$26;
        if (_bind$33.$tag === 1) {
          const _ok = _bind$33;
          _tmp$26 = _ok._0;
        } else {
          return _bind$33;
        }
        const _tmp$27 = _tmp$26;
        if (_tmp$27.$tag === 1) {
          const _Some = _tmp$27;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS16878State__3(_payload, bindings$5, v_agent$3, v_h$5, _cont_param$3, _cont$4, _err_cont$4, _arg$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS867(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_d = _State_0._3;
        const v_full = _State_0._2;
        const bindings = _State_0._1;
        const _p$2 = "topic";
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_d, "mapTaskCsv", [_p$2, 0]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_d, "inspectTaskCsv", []);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_d, "beginTaskCsvRowEdit", [0]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _p$3 = "topic";
        const _p$4 = "x";
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_p$4, "repeat", [4000]);
        let _tmp$3;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$3 = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_d, "editTaskCsvRowInput", [_p$3, _tmp$3]);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_d, "applyTaskCsvRowEdit", []);
        let _tmp$5;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$5 = _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$4, "equal", [_tmp$5, false]);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_d, "state"), "status");
        const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$5 = "48,000";
        const _p$6 = "";
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "match", [_tmp$7, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$8, [_p$5, _p$6])]);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_d, "state"), "csv"), "corrections"), _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0))]);
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_d, "state"), "csv"), "inspected"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "values"), "topic");
        const _p$7 = "Short";
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$9, "equal", [_tmp$10, _p$7]);
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_full, "dispatches"), "length"), 0]);
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _ok._0;
        } else {
          return _bind$13;
        }
        const _p$8 = "topic";
        const _p$9 = "Recovered";
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_d, "editTaskCsvRowInput", [_p$8, _p$9]);
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _ok._0;
        } else {
          return _bind$14;
        }
        const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_d, "applyTaskCsvRowEdit", []);
        let _tmp$12;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$12 = _ok._0;
        } else {
          return _bind$15;
        }
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$11, "equal", [_tmp$12, true]);
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _ok._0;
        } else {
          return _bind$16;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._7;
        const _cont = _State_1._6;
        const v_d$2 = _State_1._5;
        const v_full$2 = _State_1._4;
        const v_csv_file = _State_1._3;
        const v_preset = _State_1._2;
        const bindings$2 = _State_1._1;
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_d$2, "reopen", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_preset.val, "id")]);
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _ok._0;
        } else {
          return _bind$17;
        }
        const _tmp$13 = v_csv_file.val;
        const _p$10 = "Subject\nShort";
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$13, [_p$10]);
        let _tmp$14;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$14 = _ok._0;
        } else {
          return _bind$18;
        }
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_d$2, "importTaskCsv", [_tmp$14]);
        let _tmp$15;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _tmp$15 = _ok._0;
        } else {
          return _bind$19;
        }
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$15, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$21 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS867(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS17658State__0(_cont_param, bindings$2, v_full$2, v_d$2));
            let _tmp$16;
            if (_bind$21.$tag === 1) {
              const _ok = _bind$21;
              _tmp$16 = _ok._0;
            } else {
              const _err$2 = _bind$21;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$17 = _tmp$16;
            if (_tmp$17.$tag === 1) {
              const _Some = _tmp$17;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$16;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _tmp$16 = _ok._0;
        } else {
          return _bind$20;
        }
        const _tmp$17 = _tmp$16;
        if (_tmp$17.$tag === 1) {
          const _Some = _tmp$17;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS17658State__0(_payload, bindings$2, v_full$2, v_d$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._9;
        const _cont$2 = _State_2._8;
        const v_c = _State_2._7;
        const v_copy = _State_2._6;
        const v_form = _State_2._5;
        const v_harness = _State_2._4;
        const v_csv_file$2 = _State_2._3;
        const v_preset$2 = _State_2._2;
        const bindings$3 = _State_2._1;
        const _p$11 = "topic";
        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "mapTaskCsv", [_p$11, 0]);
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _ok._0;
        } else {
          return _bind$21;
        }
        const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "inspectTaskCsv", []);
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _ok._0;
        } else {
          return _bind$22;
        }
        const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "beginTaskCsvRowEdit", [0]);
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _ok._0;
        } else {
          return _bind$23;
        }
        const _p$12 = "topic";
        const _p$13 = "x";
        const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_p$13, "repeat", [3000]);
        let _tmp$18;
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _tmp$18 = _ok._0;
        } else {
          return _bind$24;
        }
        const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "editTaskCsvRowInput", [_p$12, _tmp$18]);
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _ok._0;
        } else {
          return _bind$25;
        }
        const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
        const _bind$26 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "applyTaskCsvRowEdit", []);
        let _tmp$20;
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _tmp$20 = _ok._0;
        } else {
          return _bind$26;
        }
        const _bind$27 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$19, "equal", [_tmp$20, false]);
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          _ok._0;
        } else {
          return _bind$27;
        }
        const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
        const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c, "state"), "status");
        const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$14 = "8,000";
        const _p$15 = "";
        const _bind$28 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$21, "match", [_tmp$22, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$23, [_p$14, _p$15])]);
        if (_bind$28.$tag === 1) {
          const _ok = _bind$28;
          _ok._0;
        } else {
          return _bind$28;
        }
        const _bind$29 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c, "state"), "csv"), "corrections"), _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0))]);
        if (_bind$29.$tag === 1) {
          const _ok = _bind$29;
          _ok._0;
        } else {
          return _bind$29;
        }
        const _bind$30 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c, "state"), "csv"), "editor"), "values"), "topic"), "length"), 3000]);
        if (_bind$30.$tag === 1) {
          const _ok = _bind$30;
          _ok._0;
        } else {
          return _bind$30;
        }
        const _p$16 = "topic";
        const _p$17 = "Fixed";
        const _bind$31 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "editTaskCsvRowInput", [_p$16, _p$17]);
        if (_bind$31.$tag === 1) {
          const _ok = _bind$31;
          _ok._0;
        } else {
          return _bind$31;
        }
        const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
        const _bind$32 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "applyTaskCsvRowEdit", []);
        let _tmp$25;
        if (_bind$32.$tag === 1) {
          const _ok = _bind$32;
          _tmp$25 = _ok._0;
        } else {
          return _bind$32;
        }
        const _bind$33 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$24, "equal", [_tmp$25, true]);
        if (_bind$33.$tag === 1) {
          const _ok = _bind$33;
          _ok._0;
        } else {
          return _bind$33;
        }
        const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
        const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 4 }], 1));
        const _p$18 = (_v__, v_index) => {
          const object_29346 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_29346, _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_copy, [v_preset$2.val])]);
          const _p$19 = `stage-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_index)}`;
          _M0FP36vectie14moondesk_2dweb6bridge3put(object_29346, "id", _p$19);
          const _p$20 = `Stage ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_index)}`;
          _M0FP36vectie14moondesk_2dweb6bridge3put(object_29346, "name", _p$20);
          const _p$21 = "p";
          _M0FP36vectie14moondesk_2dweb6bridge3put(object_29346, "purpose", _M0FP36vectie14moondesk_2dweb6bridge4call(_p$21, "repeat", [4000]));
          const _p$22 = "e";
          _M0FP36vectie14moondesk_2dweb6bridge3put(object_29346, "example", _M0FP36vectie14moondesk_2dweb6bridge4call(_p$22, "repeat", [7000]));
          return object_29346;
        };
        const _bind$34 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$26, "from", [_tmp$27, _p$18]);
        let v_stages;
        if (_bind$34.$tag === 1) {
          const _ok = _bind$34;
          v_stages = _ok._0;
        } else {
          return _bind$34;
        }
        const object_29484 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
        const _bind$35 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_copy, [v_preset$2.val]);
        let _tmp$29;
        if (_bind$35.$tag === 1) {
          const _ok = _bind$35;
          _tmp$29 = _ok._0;
        } else {
          return _bind$35;
        }
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$28, "assign", [object_29484, _tmp$29]);
        const _p$19 = "p";
        const _bind$36 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_p$19, "repeat", [1000]);
        let _tmp$30;
        if (_bind$36.$tag === 1) {
          const _ok = _bind$36;
          _tmp$30 = _ok._0;
        } else {
          return _bind$36;
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_29484, "purpose", _tmp$30);
        const object_29541 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_29541, v_form]);
        const _p$20 = "{{topic}}";
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_29541, "template", _p$20);
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_29484, "task_form", object_29541);
        const _p$21 = "moondesk.specialist-composition.v1";
        const _tmp$31 = { _0: "contract", _1: _p$21 };
        const _p$22 = (v_source) => {
          const _tmp$32 = { _0: "source", _1: v_source };
          const _p$23 = "Continue";
          return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$32, { _0: "handoff", _1: _p$23 }], 2));
        };
        const _bind$37 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_stages, "map", [_p$22]);
        let _tmp$32;
        if (_bind$37.$tag === 1) {
          const _ok = _bind$37;
          _tmp$32 = _ok._0;
        } else {
          return _bind$37;
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_29484, "composition", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$31, { _0: "stages", _1: _tmp$32 }], 2)));
        const _bind$38 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_harness.val, [_M0FP36vectie14moondesk_2dweb6bridge4list([object_29484])]);
        let v_full$3;
        if (_bind$38.$tag === 1) {
          const _ok = _bind$38;
          v_full$3 = _ok._0;
        } else {
          return _bind$38;
        }
        const v_d$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_full$3, "controller");
        const _bind$39 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_d$3, "open", []);
        let _tmp$33;
        if (_bind$39.$tag === 1) {
          const _ok = _bind$39;
          _tmp$33 = _ok._0;
        } else {
          return _bind$39;
        }
        const _bind$40 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$33, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$41 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS867(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS17658State__1(_cont_param, bindings$3, v_preset$2, v_csv_file$2, v_full$3, v_d$3, _cont$2, _err_cont$2));
            let _tmp$34;
            if (_bind$41.$tag === 1) {
              const _ok = _bind$41;
              _tmp$34 = _ok._0;
            } else {
              const _err$2 = _bind$41;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$35 = _tmp$34;
            if (_tmp$35.$tag === 1) {
              const _Some = _tmp$35;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$34;
        if (_bind$40.$tag === 1) {
          const _ok = _bind$40;
          _tmp$34 = _ok._0;
        } else {
          return _bind$40;
        }
        const _tmp$35 = _tmp$34;
        if (_tmp$35.$tag === 1) {
          const _Some = _tmp$35;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS17658State__1(_payload, bindings$3, v_preset$2, v_csv_file$2, v_full$3, v_d$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._9;
        const _cont$3 = _State_3._8;
        const v_c$2 = _State_3._7;
        const v_copy$2 = _State_3._6;
        const v_form$2 = _State_3._5;
        const v_harness$2 = _State_3._4;
        const v_csv_file$3 = _State_3._3;
        const v_preset$3 = _State_3._2;
        const bindings$4 = _State_3._1;
        const _bind$41 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$2, "reopen", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_preset$3.val, "id")]);
        if (_bind$41.$tag === 1) {
          const _ok = _bind$41;
          _ok._0;
        } else {
          return _bind$41;
        }
        const _tmp$36 = v_csv_file$3.val;
        const _p$23 = "Subject\nShort";
        const _bind$42 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$36, [_p$23]);
        let _tmp$37;
        if (_bind$42.$tag === 1) {
          const _ok = _bind$42;
          _tmp$37 = _ok._0;
        } else {
          return _bind$42;
        }
        const _bind$43 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$2, "importTaskCsv", [_tmp$37]);
        let _tmp$38;
        if (_bind$43.$tag === 1) {
          const _ok = _bind$43;
          _tmp$38 = _ok._0;
        } else {
          return _bind$43;
        }
        const _bind$44 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$38, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$45 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS867(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS17658State__2(_cont_param, bindings$4, v_preset$3, v_csv_file$3, v_harness$2, v_form$2, v_copy$2, v_c$2, _cont$3, _err_cont$3));
            let _tmp$39;
            if (_bind$45.$tag === 1) {
              const _ok = _bind$45;
              _tmp$39 = _ok._0;
            } else {
              const _err$2 = _bind$45;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$40 = _tmp$39;
            if (_tmp$40.$tag === 1) {
              const _Some = _tmp$40;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$39;
        if (_bind$44.$tag === 1) {
          const _ok = _bind$44;
          _tmp$39 = _ok._0;
        } else {
          return _bind$44;
        }
        const _tmp$40 = _tmp$39;
        if (_tmp$40.$tag === 1) {
          const _Some = _tmp$40;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS17658State__2(_payload, bindings$4, v_preset$3, v_csv_file$3, v_harness$2, v_form$2, v_copy$2, v_c$2, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS868(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _arg = _State_0._3;
        const v_h = _State_0._2;
        const bindings = _State_0._1;
        const _cont_param = _State_0._0;
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg, "equal", [_cont_param, true]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "dispatches"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), _M0FP36vectie14moondesk_2dweb6bridge4text(2));
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$2 = "Compare Shortened for Founder";
        const _p$3 = "";
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "match", [_tmp$4, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$2, _p$3])]);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._5;
        const _cont = _State_1._4;
        const v_c = _State_1._3;
        const v_h$2 = _State_1._2;
        const bindings$2 = _State_1._1;
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c, "state"), "csv"), "corrections"), _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "topic");
        const _p$4 = "Shortened";
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "equal", [_tmp$7, _p$4]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _arg$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "prepareTaskCsvRow", []);
        let _tmp$8;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$8 = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$8, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$8 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS18348State__0(_cont_param$2, bindings$2, v_h$2, _arg$2));
            let _tmp$9;
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              _tmp$9 = _ok._0;
            } else {
              const _err$2 = _bind$8;
              _err = _err$2._0;
              break _L$2;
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
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$9 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$10 = _tmp$9;
        if (_tmp$10.$tag === 1) {
          const _Some = _tmp$10;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS18348State__0(_payload, bindings$2, v_h$2, _arg$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _arg$3 = _State_2._7;
        const _err_cont$2 = _State_2._6;
        const _cont$2 = _State_2._5;
        const v_c$2 = _State_2._4;
        const v_h$3 = _State_2._3;
        const v_waiting = _State_2._2;
        const bindings$3 = _State_2._1;
        const _cont_param$2 = _State_2._0;
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$3, "equal", [_cont_param$2, false]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$3, "dispatches"), "length"), 0]);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        v_waiting.val = false;
        v_waiting.val;
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$2, "open", []);
        let _tmp$11;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$11 = _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$11, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$12 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS18348State__1(_cont_param$3, bindings$3, v_h$3, v_c$2, _cont$2, _err_cont$2));
            let _tmp$12;
            if (_bind$12.$tag === 1) {
              const _ok = _bind$12;
              _tmp$12 = _ok._0;
            } else {
              const _err$2 = _bind$12;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$13 = _tmp$12;
            if (_tmp$13.$tag === 1) {
              const _Some = _tmp$13;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$12;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$12 = _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$13 = _tmp$12;
        if (_tmp$13.$tag === 1) {
          const _Some = _tmp$13;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS18348State__1(_payload, bindings$3, v_h$3, v_c$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._7;
        const _cont$3 = _State_3._6;
        const v_h$4 = _State_3._5;
        const v_waiting$2 = _State_3._4;
        const v_wait = _State_3._3;
        const v_agent = _State_3._2;
        const bindings$4 = _State_3._1;
        const _cont_param$3 = _State_3._0;
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$3, "beginTaskCsvRowEdit", [1]);
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$3, "state"), "csv"), "editor"), "values"), "topic"), "length"), 4001]);
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _ok._0;
        } else {
          return _bind$13;
        }
        const _p$5 = "topic";
        const _p$6 = "Shortened";
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$3, "editTaskCsvRowInput", [_p$5, _p$6]);
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _ok._0;
        } else {
          return _bind$14;
        }
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$3, "applyTaskCsvRowEdit", []);
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _ok._0;
        } else {
          return _bind$15;
        }
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$3, "selectTaskCsvRow", [1]);
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _ok._0;
        } else {
          return _bind$16;
        }
        v_waiting$2.val = true;
        v_waiting$2.val;
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$3, "prepareTaskCsvRow", []);
        let v_pending;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          v_pending = _ok._0;
        } else {
          return _bind$17;
        }
        const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$3, "beginTaskCsvRowEdit", [0]);
        let _tmp$15;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$15 = _ok._0;
        } else {
          return _bind$18;
        }
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$14, "equal", [_tmp$15, false]);
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _ok._0;
        } else {
          return _bind$19;
        }
        const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$3, "resetTaskCsvRow", [1]);
        let _tmp$17;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _tmp$17 = _ok._0;
        } else {
          return _bind$20;
        }
        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$16, "equal", [_tmp$17, false]);
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _ok._0;
        } else {
          return _bind$21;
        }
        const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
        const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$3, "resetTaskCsvCorrections", []);
        let _tmp$19;
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _tmp$19 = _ok._0;
        } else {
          return _bind$22;
        }
        const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$18, "equal", [_tmp$19, false]);
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _ok._0;
        } else {
          return _bind$23;
        }
        const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$3, "close", []);
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _ok._0;
        } else {
          return _bind$24;
        }
        const _tmp$20 = { _0: "ok", _1: true };
        const _p$7 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$4, _err_cont$4) => {
          const _p$8 = "moonsuite.agent-catalog.v1";
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "contract_id", _1: _p$8 }, { _0: "ok", _1: true }, { _0: "agents", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([v_agent.val]) }], 3))));
        });
        const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_wait, "resolve", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$20, { _0: "json", _1: _p$7 }], 2))]);
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _ok._0;
        } else {
          return _bind$25;
        }
        const _arg$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
        const _bind$26 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(v_pending, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$27 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS18348State__2(_cont_param$4, bindings$4, v_waiting$2, v_h$4, _cont_param$3, _cont$3, _err_cont$3, _arg$4));
            let _tmp$21;
            if (_bind$27.$tag === 1) {
              const _ok = _bind$27;
              _tmp$21 = _ok._0;
            } else {
              const _err$2 = _bind$27;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$22 = _tmp$21;
            if (_tmp$22.$tag === 1) {
              const _Some = _tmp$22;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$21;
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _tmp$21 = _ok._0;
        } else {
          return _bind$26;
        }
        const _tmp$22 = _tmp$21;
        if (_tmp$22.$tag === 1) {
          const _Some = _tmp$22;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS18348State__2(_payload, bindings$4, v_waiting$2, v_h$4, _cont_param$3, _cont$3, _err_cont$3, _arg$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initialize(bindings) {
  const v_agent = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_preset = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_csv_file = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_harness = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_imported = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _p$2 = (arg_0, arg_1) => {
    const v_records = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_0, () => _M0FP36vectie14moondesk_2dweb6bridge4list([v_preset.val]));
    const v_extra = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Map");
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "specialistStorageKeyFor");
    const _p$3 = "csv-library";
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_p$3]);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
    const _p$4 = "moondesk.specialist-library.v1";
    const v_values = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$4, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "stringify", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "contract", _1: _p$4 }, { _0: "records", _1: v_records }], 2))])])])]);
    const _p$5 = (v_key) => _M0FP36vectie14moondesk_2dweb6bridge8or__else(_M0FP36vectie14moondesk_2dweb6bridge4call(v_values, "get", [v_key]), () => _M0FP36vectie14moondesk_2dweb6bridge11null__value);
    const _tmp$6 = { _0: "getItem", _1: _p$5 };
    const _p$6 = (v_key, v_value) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_values, "set", [v_key, v_value]);
    const v_storage = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$6, { _0: "setItem", _1: _p$6 }], 2));
    const v_agents = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge4list([v_agent.val]));
    const v_serial = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const v_dispatches = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const v_requests = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "createSpecialistController");
    const object_1827 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _p$7 = "csv-library";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_1827, "scope", _p$7);
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_1827, "storage", v_storage);
    const _p$8 = (v_url) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_requests, "push", [v_url]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$8 = { _0: "ok", _1: true };
      const _p$9 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
        const _p$10 = "moonsuite.agent-catalog.v1";
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "contract_id", _1: _p$10 }, { _0: "ok", _1: true }, { _0: "agents", _1: v_agents.val }], 3))));
      });
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, { _0: "json", _1: _p$9 }], 2))));
    });
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_1827, "fetch", _p$8);
    const _p$9 = (v_args) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_dispatches, "push", [v_args]);
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_1827, "dispatch", _M0FP36vectie14moondesk_2dweb6bridge8variadic(_p$9));
    const _p$10 = () => {
      v_serial.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_serial.val, 1);
      const _p$11 = `csv-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_serial.val)}`;
      return _p$11;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_1827, "id", _p$10);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_1827, v_extra]);
    const v_controller = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [object_1827]);
    const _tmp$8 = { _0: "controller", _1: v_controller };
    const _tmp$9 = { _0: "storage", _1: v_storage };
    const _tmp$10 = { _0: "dispatches", _1: v_dispatches };
    const _tmp$11 = { _0: "requests", _1: v_requests };
    const _p$11 = (v_next) => {
      v_agents.val = v_next;
      v_agents.val;
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, _tmp$9, _tmp$10, _tmp$11, { _0: "setAgents", _1: _p$11 }], 5));
  };
  v_harness.val = _p$2;
  const _p$3 = (v_h, arg_1) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_source = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => {
      const _p$4 = "Subject,Reader\n001.00,Founder\n2026-10-12,Analyst";
      return _p$4;
    });
    const v_c = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "controller");
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "open", []);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$2, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS847(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS2618State__1(_cont_param, bindings, v_preset, v_csv_file, v_source, v_c, _cont, _err_cont));
        let _tmp$3;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$3 = _ok._0;
        } else {
          const _err$2 = _bind$5;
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
    let _tmp$3;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$3 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$4 = _tmp$3;
    if (_tmp$4.$tag === 1) {
      const _Some = _tmp$4;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS847(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS2618State__1(_payload, bindings, v_preset, v_csv_file, v_source, v_c, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_imported.val = _p$3;
  const _p$4 = "moondesk.specialist-task-form.v1";
  const _tmp$2 = { _0: "contract", _1: _p$4 };
  const _p$5 = "Compare {{topic}} for {{audience}}. Repeat {{topic}}.";
  const v_form = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, { _0: "template", _1: _p$5 }], 2));
  const _p$6 = "moonsuite.agent-passport.v1";
  const _tmp$3 = { _0: "contract_id", _1: _p$6 };
  const _p$7 = "moonbook";
  const _tmp$4 = { _0: "source_kind", _1: _p$7 };
  const _p$8 = "book-a";
  const _tmp$5 = { _0: "workspace_id", _1: _p$8 };
  const _p$9 = "source-book";
  const _tmp$6 = { _0: "book_id", _1: _p$9 };
  const _p$10 = "Source Book";
  const _tmp$7 = { _0: "name", _1: _p$10 };
  const _p$11 = "1.0.0";
  const _tmp$8 = { _0: "version", _1: _p$11 };
  const _p$12 = "ready";
  const _tmp$9 = { _0: "status", _1: _p$12 };
  const _p$13 = "Evidence";
  v_agent.val = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, { _0: "capabilities", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_p$13]) }], 8));
  const v_book = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "workspace_id", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_agent.val, "workspace_id") }, { _0: "book_id", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_agent.val, "book_id") }, { _0: "name", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_agent.val, "name") }, { _0: "version", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_agent.val, "version") }], 4));
  const _p$14 = "moondesk.specialist-preset.v1";
  const _tmp$10 = { _0: "contract", _1: _p$14 };
  const _p$15 = "analyst";
  const _tmp$11 = { _0: "id", _1: _p$15 };
  const _tmp$12 = { _0: "revision", _1: 4 };
  const _p$16 = "Analyst";
  const _tmp$13 = { _0: "name", _1: _p$16 };
  const _p$17 = "Compare evidence";
  const _tmp$14 = { _0: "purpose", _1: _p$17 };
  const _p$18 = "Compare Q3";
  const _tmp$15 = { _0: "example", _1: _p$18 };
  const _tmp$16 = { _0: "book", _1: v_book };
  const _p$19 = "Evidence";
  const _tmp$17 = { _0: "capabilities", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_p$19]) };
  const _p$20 = "raw/report.md";
  v_preset.val = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$10, _tmp$11, _tmp$12, _tmp$13, _tmp$14, _tmp$15, _tmp$16, _tmp$17, { _0: "knowledge_paths", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_p$20]) }, { _0: "task_form", _1: v_form }], 10));
  const _p$21 = (v_value) => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_value])]);
  const v_copy = _p$21;
  const _p$22 = (v_source, arg_1) => {
    const v_name = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => {
      const _p$23 = "tasks.csv";
      return _p$23;
    });
    const _tmp$18 = { _0: "name", _1: v_name };
    const _tmp$19 = { _0: "size", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("TextEncoder"), []), "encode", [v_source]), "length") };
    const _p$23 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_M0FP36vectie14moondesk_2dweb6bridge6global("TextEncoder"), []);
      let _tmp$20;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$20 = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$20, "encode", [v_source]);
      let _tmp$21;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$21 = _ok._0;
      } else {
        return _bind$4;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$21, "buffer")));
    });
    return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$18, _tmp$19, { _0: "arrayBuffer", _1: _p$23 }], 3));
  };
  v_csv_file.val = _p$22;
  const _p$23 = () => {
    const v_resolve = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_reject = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge6global("Promise");
    const _p$24 = (v_yes, v_no) => {
      v_resolve.val = v_yes;
      v_resolve.val;
      v_reject.val = v_no;
      v_reject.val;
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const v_promise = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$18, [_p$24]);
    return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "promise", _1: v_promise }, { _0: "resolve", _1: v_resolve.val }, { _0: "reject", _1: v_reject.val }], 3));
  };
  const v_deferred = _p$23;
  const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$24 = "JSONL controller rejects failed imports atomically and ignores late reads after switching creator";
  const _p$25 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_harness.val, []);
    let v_h;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_h = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_imported.val, [v_h]);
    let _tmp$19;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$19 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$19, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS848(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS3008State__3(_cont_param, bindings, v_preset, v_csv_file, v_deferred, v_h, _cont, _err_cont));
        let _tmp$20;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$20 = _ok._0;
        } else {
          const _err$2 = _bind$6;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$21 = _tmp$20;
        if (_tmp$21.$tag === 1) {
          const _Some = _tmp$21;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$20;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$20 = _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$21 = _tmp$20;
    if (_tmp$21.$tag === 1) {
      const _Some = _tmp$21;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS848(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS3008State__3(_payload, bindings, v_preset, v_csv_file, v_deferred, v_h, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$18, [_p$24, _p$25]);
  const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$26 = "CSV parser preserves lexical strings, CRLF, BOM, multiline quoting, commas, escapes and literal formulas";
  const _p$27 = () => {
    const v_rows = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "parseTaskCsv");
    const _p$28 = "﻿ID,Topic,Audience\r\n00123,\"00.050, \"\"quoted\"\"\r\nline\",  Founder  \r\n=1+2,$& {{other}},FALSE\r\n";
    const v_csv = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$20, [_p$28]);
    const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_csv, "headers");
    const _p$29 = "ID";
    const _p$30 = "Topic";
    const _p$31 = "Audience";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$21, "deepEqual", [_tmp$22, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$29, _p$30, _p$31])]);
    const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_csv, "rows");
    const _tmp$25 = { _0: "number", _1: 2 };
    const _p$32 = "00123";
    const _p$33 = "00.050, \"quoted\"\r\nline";
    const _p$34 = "  Founder  ";
    const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$25, { _0: "cells", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_p$32, _p$33, _p$34]) }], 2));
    const _tmp$27 = { _0: "number", _1: 3 };
    const _p$35 = "=1+2";
    const _p$36 = "$& {{other}}";
    const _p$37 = "FALSE";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$23, "deepEqual", [_tmp$24, _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$26, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$27, { _0: "cells", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_p$35, _p$36, _p$37]) }], 2))])]);
    v_rows.val = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "inspectTaskCsv"), [v_form, v_csv, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "topic", _1: 1 }, { _0: "audience", _1: 2 }], 2))]);
    const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_rows.val, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "task");
    const _p$38 = "Compare 00.050, \"quoted\"\r\nline for   Founder  . Repeat 00.050, \"quoted\"\r\nline.";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$28, "equal", [_tmp$29, _p$38]);
    const _tmp$30 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$31 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_rows.val, _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "task");
    const _p$39 = "Compare $& {{other}} for FALSE. Repeat $& {{other}}.";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$30, "equal", [_tmp$31, _p$39]);
    const _tmp$32 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$33 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "parseTaskCsv");
    const _p$40 = "h\rvalue\r";
    const _tmp$34 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$33, [_p$40]), "rows"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "cells");
    const _p$41 = "value";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$32, "deepEqual", [_tmp$34, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$41])]);
    const _tmp$35 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$36 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "parseTaskCsv");
    const _p$42 = "a,b\n\"\",";
    const _tmp$37 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$36, [_p$42]), "rows"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "cells");
    const _p$43 = "";
    const _p$44 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$35, "deepEqual", [_tmp$37, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$43, _p$44])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$19, [_p$26, _p$27]);
  const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$28 = "malformed CSV, blank or duplicate headers, quote ambiguity and bounds fail explicitly";
  const _p$29 = () => {
    const _p$30 = "";
    const _p$31 = "\n";
    const _p$32 = "Only a header";
    const _p$33 = "a,a\nx,y";
    const _p$34 = " a ,a\nx,y";
    const _p$35 = "a, \nx,y";
    const _p$36 = "x";
    const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge4call(_p$36, "repeat", [201]);
    const _p$37 = "\ny";
    const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$21, _p$37);
    const _p$38 = "a\n\"unfinished";
    const _p$39 = "a\nno\"quote";
    const _p$40 = "a\n\"yes\" trailing";
    const _p$41 = "a\n\u0000";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$30, _p$31, _p$32, _p$33, _p$34, _p$35, _tmp$22, _p$38, _p$39, _p$40, _p$41]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$23 = 0;
    while (true) {
      const _ = _tmp$23;
      if (_ < _bind$4) {
        const item_4514 = _bind$5[_];
        const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$42 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "parseTaskCsv"), [item_4514]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$24, "throws", [_p$42]);
        _tmp$23 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$42 = () => {
      const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "parseTaskCsv");
      const _p$43 = "a\n";
      const _p$44 = "x";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$25, [_M0FP36vectie14moondesk_2dweb6bridge3add(_p$43, _M0FP36vectie14moondesk_2dweb6bridge4call(_p$44, "repeat", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "taskCsvLimits"), "bytes")]))]);
    };
    const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$43 = "512 KiB";
    const _p$44 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$24, "throws", [_p$42, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$25, [_p$43, _p$44])]);
    const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$45 = () => {
      const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "parseTaskCsv");
      const _p$46 = "a\n";
      const _p$47 = "é";
      const _p$48 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "taskCsvLimits"), "bytes")) / _M0FP36vectie14moondesk_2dweb6bridge6number(2);
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$27, [_M0FP36vectie14moondesk_2dweb6bridge3add(_p$46, _M0FP36vectie14moondesk_2dweb6bridge4call(_p$47, "repeat", [_p$48]))]);
    };
    const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$46 = "512 KiB";
    const _p$47 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$26, "throws", [_p$45, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$27, [_p$46, _p$47])]);
    const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$48 = () => {
      const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "parseTaskCsv");
      const _tmp$30 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
      const _tmp$31 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 33 }], 1));
      const _p$49 = (_v__, v_i) => {
        const _p$50 = "h";
        return _M0FP36vectie14moondesk_2dweb6bridge3add(_p$50, v_i);
      };
      const _tmp$32 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$30, "from", [_tmp$31, _p$49]);
      const _p$50 = ",";
      const _tmp$33 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$32, "join", [_p$50]);
      const _p$51 = "\nx";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$29, [_M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$33, _p$51)]);
    };
    const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$49 = "32 columns";
    const _p$50 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$28, "throws", [_p$48, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$29, [_p$49, _p$50])]);
    const _tmp$30 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$51 = () => {
      const _tmp$31 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "parseTaskCsv");
      const _p$52 = "a\n";
      const _tmp$32 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), [101]);
      const _p$53 = "x";
      const _tmp$33 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$32, "fill", [_p$53]);
      const _p$54 = "\n";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$31, [_M0FP36vectie14moondesk_2dweb6bridge3add(_p$52, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$33, "join", [_p$54]))]);
    };
    const _tmp$31 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$52 = "100 task rows";
    const _p$53 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$30, "throws", [_p$51, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$31, [_p$52, _p$53])]);
    const _tmp$32 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$33 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "parseTaskCsv");
    const _p$54 = "a\n";
    const _tmp$34 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), [100]);
    const _p$55 = "x";
    const _tmp$35 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$34, "fill", [_p$55]);
    const _p$56 = "\n";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$32, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$33, [_M0FP36vectie14moondesk_2dweb6bridge3add(_p$54, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$35, "join", [_p$56]))]), "rows"), "length"), 100]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$20, [_p$28, _p$29]);
  const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$30 = "mapping is explicit, supports reordered columns and reports per-row blank, width and length errors";
  const _p$31 = () => {
    const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "parseTaskCsv");
    const _p$32 = "Reader,Subject\nFounder,001\n,\nOnly one\nA,B,extra\nA,";
    const _p$33 = "x";
    const v_csv = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$22, [_M0FP36vectie14moondesk_2dweb6bridge3add(_p$32, _M0FP36vectie14moondesk_2dweb6bridge4call(_p$33, "repeat", [4001]))]);
    const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "topic", _1: 0 }], 1));
    const _p$34 = "1";
    const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "topic", _1: _p$34 }, { _0: "audience", _1: 0 }], 2));
    const _tmp$26 = { _0: "topic", _1: 1 };
    const _p$35 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$23, _tmp$24, _tmp$25, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$26, { _0: "audience", _1: _p$35 }], 2)), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "create", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "topic", _1: 1 }, { _0: "audience", _1: 0 }], 2))])]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$27 = 0;
    while (true) {
      const _ = _tmp$27;
      if (_ < _bind$4) {
        const item_5434 = _bind$5[_];
        const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$36 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "inspectTaskCsv"), [v_form, v_csv, item_5434]);
        const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$37 = "Map";
        const _p$38 = "";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$28, "throws", [_p$36, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$29, [_p$37, _p$38])]);
        _tmp$27 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_rows = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "inspectTaskCsv"), [v_form, v_csv, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "topic", _1: 1 }, { _0: "audience", _1: 0 }], 2))]);
    const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_rows, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "task");
    const _p$36 = "Compare 001 for Founder. Repeat 001.";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$28, "equal", [_tmp$29, _p$36]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_rows, _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "errors"), "length"), 2]);
    const _tmp$30 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$31 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_rows, _M0FP36vectie14moondesk_2dweb6bridge4text(2)), "errors");
    const _p$37 = " ";
    const _tmp$32 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$31, "join", [_p$37]);
    const _tmp$33 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$38 = "Expected 2 cells; found 1";
    const _p$39 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$30, "match", [_tmp$32, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$33, [_p$38, _p$39])]);
    const _tmp$34 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$35 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_rows, _M0FP36vectie14moondesk_2dweb6bridge4text(3)), "errors");
    const _p$40 = " ";
    const _tmp$36 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$35, "join", [_p$40]);
    const _tmp$37 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$41 = "Expected 2 cells; found 3";
    const _p$42 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$34, "match", [_tmp$36, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$37, [_p$41, _p$42])]);
    const _tmp$38 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$39 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_rows, _M0FP36vectie14moondesk_2dweb6bridge4text(4)), "errors");
    const _p$43 = " ";
    const _tmp$40 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$39, "join", [_p$43]);
    const _tmp$41 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$44 = "4,000";
    const _p$45 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$38, "match", [_tmp$40, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$41, [_p$44, _p$45])]);
    const _tmp$42 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$43 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_rows, "slice", [1]);
    const _p$46 = (v_row) => {
      const _tmp$44 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "task");
      const _p$47 = "";
      const _p$48 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$44, _p$47);
      return _p$48;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$42, "equal", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$43, "every", [_p$46]), true]);
    const object_6091 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_6091, v_form]);
    const _p$47 = "{{topic}}{{topic}}{{topic}}";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_6091, "template", _p$47);
    const _tmp$44 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$45 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "inspectTaskCsv");
    const _tmp$46 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "parseTaskCsv");
    const _p$48 = "Topic\n";
    const _p$49 = "x";
    const _tmp$47 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$45, [object_6091, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$46, [_M0FP36vectie14moondesk_2dweb6bridge3add(_p$48, _M0FP36vectie14moondesk_2dweb6bridge4call(_p$49, "repeat", [3000]))]), _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "topic", _1: 0 }], 1))]), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "errors"), _M0FP36vectie14moondesk_2dweb6bridge4text(0));
    const _tmp$48 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$50 = "8,000";
    const _p$51 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$44, "match", [_tmp$47, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$48, [_p$50, _p$51])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$21, [_p$30, _p$31]);
  const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$32 = "saved CSV creator prepares one exact selected row and returns for another without saved changes or sending";
  const _p$33 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_harness.val, []);
    let v_h;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_h = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_imported.val, [v_h]);
    let _tmp$23;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$23 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$23, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS849(_cont, new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS3748State__5(_cont_param, bindings, v_agent, v_preset, v_h, _err_cont));
        let _tmp$24;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$24 = _ok._0;
        } else {
          const _err$2 = _bind$6;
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
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$24 = _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$25 = _tmp$24;
    if (_tmp$25.$tag === 1) {
      const _Some = _tmp$25;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS849(_cont, new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS3748State__5(_payload, bindings, v_agent, v_preset, v_h, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$22, [_p$32, _p$33]);
  const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$34 = "saved composed snapshots and variant lineage stay pinned when sources and saved definition change";
  const _p$35 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const object_7818 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_copy, [v_preset.val]);
    let _tmp$25;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$25 = _ok._0;
    } else {
      return _bind$3;
    }
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$24, "assign", [object_7818, _tmp$25]);
    const _p$36 = "one";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_7818, "id", _p$36);
    const _p$37 = "One";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_7818, "name", _p$37);
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_7818, "revision", 2);
    const object_7882 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_copy, [v_preset.val]);
    let _tmp$27;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$27 = _ok._0;
    } else {
      return _bind$4;
    }
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$26, "assign", [object_7882, _tmp$27]);
    const _p$38 = "two";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_7882, "id", _p$38);
    const _p$39 = "Two";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_7882, "name", _p$39);
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_7882, "revision", 3);
    const object_7958 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_copy, [v_preset.val]);
    let _tmp$29;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$29 = _ok._0;
    } else {
      return _bind$5;
    }
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$28, "assign", [object_7958, _tmp$29]);
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_7958, "revision", 8);
    const _p$40 = "moondesk.specialist-variant.v1";
    const _tmp$30 = { _0: "contract", _1: _p$40 };
    const _p$41 = "origin";
    const _tmp$31 = { _0: "source_id", _1: _p$41 };
    const _p$42 = "Origin";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_7958, "variant", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$30, _tmp$31, { _0: "source_name", _1: _p$42 }, { _0: "source_revision", _1: 6 }], 4)));
    const _p$43 = "moondesk.specialist-composition.v1";
    const _tmp$32 = { _0: "contract", _1: _p$43 };
    const _tmp$33 = { _0: "source", _1: object_7818 };
    const _p$44 = "Cite findings";
    const _tmp$34 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$33, { _0: "handoff", _1: _p$44 }], 2));
    const _tmp$35 = { _0: "source", _1: object_7882 };
    const _p$45 = "Review claims";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_7958, "composition", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$32, { _0: "stages", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$34, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$35, { _0: "handoff", _1: _p$45 }], 2))]) }], 2)));
    const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_harness.val, [_M0FP36vectie14moondesk_2dweb6bridge4list([object_7958, object_7818, object_7882])]);
    let v_h;
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      v_h = _ok._0;
    } else {
      return _bind$6;
    }
    const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_imported.val, [v_h]);
    let _tmp$36;
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      _tmp$36 = _ok._0;
    } else {
      return _bind$7;
    }
    const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$36, (_cont_param) => {
      let _err;
      _L: {
        const _bind$9 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS850(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS4748State__2(_cont_param, bindings, v_copy, object_7958, v_h, _cont, _err_cont));
        let _tmp$37;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$37 = _ok._0;
        } else {
          const _err$2 = _bind$9;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$38 = _tmp$37;
        if (_tmp$38.$tag === 1) {
          const _Some = _tmp$38;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$37;
    if (_bind$8.$tag === 1) {
      const _ok = _bind$8;
      _tmp$37 = _ok._0;
    } else {
      return _bind$8;
    }
    const _tmp$38 = _tmp$37;
    if (_tmp$38.$tag === 1) {
      const _Some = _tmp$38;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS850(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS4748State__2(_payload, bindings, v_copy, object_7958, v_h, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$23, [_p$34, _p$35]);
  const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$36 = "incomplete mapping, invalid row and changed mapping cannot prepare a stale selected brief";
  const _p$37 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_harness.val, []);
    let v_h;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_h = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$25 = v_imported.val;
    const _p$38 = "Subject,Reader\n001,Founder\n,";
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$25, [v_h, _p$38]);
    let _tmp$26;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$26 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$26, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS851(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5228State__3(_cont_param, bindings, v_h, _cont, _err_cont));
        let _tmp$27;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$27 = _ok._0;
        } else {
          const _err$2 = _bind$6;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$28 = _tmp$27;
        if (_tmp$28.$tag === 1) {
          const _Some = _tmp$28;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$27;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$27 = _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$28 = _tmp$27;
    if (_tmp$28.$tag === 1) {
      const _Some = _tmp$28;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS851(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5228State__3(_payload, bindings, v_h, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$24, [_p$36, _p$37]);
  const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$38 = "imports require a saved exact task-form creator and preserve an existing batch after invalid input";
  const _p$39 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_harness.val, []);
    let v_h;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_h = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_imported.val, [v_h]);
    let _tmp$26;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$26 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$26, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS852(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5858State__8(_cont_param, bindings, v_preset, v_csv_file, v_harness, v_copy, _cont, _err_cont));
        let _tmp$27;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$27 = _ok._0;
        } else {
          const _err$2 = _bind$6;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$28 = _tmp$27;
        if (_tmp$28.$tag === 1) {
          const _Some = _tmp$28;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$27;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$27 = _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$28 = _tmp$27;
    if (_tmp$28.$tag === 1) {
      const _Some = _tmp$28;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS852(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS5858State__8(_payload, bindings, v_preset, v_csv_file, v_harness, v_copy, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$25, [_p$38, _p$39]);
  const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$40 = "latest file read owns the batch and stale failures cannot erase newer status or data";
  const _p$41 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_status = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_harness.val, []);
    let v_h;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_h = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_imported.val, [v_h]);
    let _tmp$27;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$27 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$27, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS853(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS7378State__2(_cont_param, bindings, v_csv_file, v_copy, v_deferred, v_status, _cont, _err_cont));
        let _tmp$28;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$28 = _ok._0;
        } else {
          const _err$2 = _bind$6;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$29 = _tmp$28;
        if (_tmp$29.$tag === 1) {
          const _Some = _tmp$29;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$28;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$28 = _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$29 = _tmp$28;
    if (_tmp$29.$tag === 1) {
      const _Some = _tmp$29;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS853(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS7378State__2(_payload, bindings, v_csv_file, v_copy, v_deferred, v_status, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$26, [_p$40, _p$41]);
  const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$42 = "Close, switching, revision and clearing cancel late imports while preserving intended recovery";
  const _p$43 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _p$44 = "close";
    const _p$45 = "reopen";
    const _p$46 = "revise";
    const _p$47 = "newDraft";
    const _p$48 = "clearTaskCsv";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$44, _p$45, _p$46, _p$47, _p$48]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    return _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS854(_cont, new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS7929_2afor__1(0, bindings, v_preset, v_harness, v_imported, v_copy, v_deferred, _bind$4, _bind$5, _err_cont));
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$27, [_p$42, _p$43]);
  const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$44 = "Book drift and ordinary bridge unsent-work rejection keep selected rows recoverable for retry";
  const _p$45 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_brief = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_harness.val, []);
    let v_h;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_h = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_imported.val, [v_h]);
    let _tmp$29;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$29 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$29, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS855(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS8888State__3(_cont_param, bindings, v_agent, v_brief, v_h, _cont, _err_cont));
        let _tmp$30;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$30 = _ok._0;
        } else {
          const _err$2 = _bind$6;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$31 = _tmp$30;
        if (_tmp$31.$tag === 1) {
          const _Some = _tmp$31;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$30;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$30 = _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$31 = _tmp$30;
    if (_tmp$31.$tag === 1) {
      const _Some = _tmp$31;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS855(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS8888State__3(_payload, bindings, v_agent, v_brief, v_h, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$28, [_p$44, _p$45]);
  const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$46 = "preparation locks rows and imports, and Close cancels delayed catalog ownership";
  const _p$47 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_deferred, []);
    let v_deferred_catalog;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_deferred_catalog = _ok._0;
    } else {
      return _bind$3;
    }
    const v_catalog_wait = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
    const _tmp$30 = v_harness.val;
    const _tmp$31 = _M0FP36vectie14moondesk_2dweb6bridge4list([v_preset.val]);
    const _p$48 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_catalog_wait.val)) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge3get(v_deferred_catalog, "promise")));
      } else {
        const _tmp$32 = { _0: "ok", _1: true };
        const _p$49 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$3, _err_cont$3) => {
          const _p$50 = "moonsuite.agent-catalog.v1";
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "contract_id", _1: _p$50 }, { _0: "ok", _1: true }, { _0: "agents", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([v_agent.val]) }], 3))));
        });
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$32, { _0: "json", _1: _p$49 }], 2))));
      }
    });
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$30, [_tmp$31, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "fetch", _1: _p$48 }], 1))]);
    let v_h;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      v_h = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_imported.val, [v_h]);
    let _tmp$32;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$32 = _ok._0;
    } else {
      return _bind$5;
    }
    const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$32, (_cont_param) => {
      let _err;
      _L: {
        const _bind$7 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS856(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS9538State__2(_cont_param, bindings, v_agent, v_csv_file, v_deferred_catalog, v_catalog_wait, v_h, _cont, _err_cont));
        let _tmp$33;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$33 = _ok._0;
        } else {
          const _err$2 = _bind$7;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$34 = _tmp$33;
        if (_tmp$34.$tag === 1) {
          const _Some = _tmp$34;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$33;
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _tmp$33 = _ok._0;
    } else {
      return _bind$6;
    }
    const _tmp$34 = _tmp$33;
    if (_tmp$34.$tag === 1) {
      const _Some = _tmp$34;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS856(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS9538State__2(_payload, bindings, v_agent, v_csv_file, v_deferred_catalog, v_catalog_wait, v_h, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$29, [_p$46, _p$47]);
  const _tmp$30 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$48 = "reload has no imported task data and manual invocation values remain independent";
  const _p$49 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_harness.val, []);
    let v_h;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_h = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_imported.val, [v_h]);
    let _tmp$31;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$31 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$31, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS857(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS10238State__1(_cont_param, bindings, v_preset, v_harness, v_h, _cont, _err_cont));
        let _tmp$32;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$32 = _ok._0;
        } else {
          const _err$2 = _bind$6;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$33 = _tmp$32;
        if (_tmp$33.$tag === 1) {
          const _Some = _tmp$33;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$32;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$32 = _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$33 = _tmp$32;
    if (_tmp$33.$tag === 1) {
      const _Some = _tmp$33;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS857(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS10238State__1(_payload, bindings, v_preset, v_harness, v_h, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$30, [_p$48, _p$49]);
  const _tmp$31 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$50 = "production bridge retains all ordinary unsent-work guards and has no implicit Send";
  const _p$51 = () => {
    const _tmp$32 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "readFileSync");
    const _tmp$33 = _M0FP36vectie14moondesk_2dweb6bridge6global("URL");
    const _p$52 = "./main/specialist_builder.mbt";
    const _tmp$34 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$33, [_p$52, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "meta"), "url")]);
    const _p$53 = "utf8";
    const v_native = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$32, [_tmp$34, _p$53]);
    const _p$54 = "model.request_prompt";
    const _p$55 = "model.mooncode_prompt";
    const _p$56 = "model.mooncode_images";
    const _p$57 = "model.mooncode_task_intent_submit_pending";
    const _p$58 = "markdown_navigation_needs_confirmation";
    const _p$59 = "office_editor_dirty";
    const _p$60 = "source_pane_dirty";
    const _p$61 = "model.git_review_note";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$54, _p$55, _p$56, _p$57, _p$58, _p$59, _p$60, _p$61]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$35 = 0;
    while (true) {
      const _ = _tmp$35;
      if (_ < _bind$4) {
        const item_15085 = _bind$5[_];
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "ok", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_native, "includes", [item_15085]), item_15085]);
        _tmp$35 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$36 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$37 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$62 = "SubmitWikiChat";
    const _p$63 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$36, "doesNotMatch", [v_native, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$37, [_p$62, _p$63])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$31, [_p$50, _p$51]);
  const _tmp$32 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$52 = "row-level complete brief limits are visible even when each mapped input and filled task fits";
  const _p$53 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$33 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
    const _tmp$34 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 4 }], 1));
    const _p$54 = (_v__, v_index) => {
      const object_15603 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_15603, _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_copy, [v_preset.val])]);
      const _p$55 = `stage-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_index)}`;
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_15603, "id", _p$55);
      const _p$56 = `Stage ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_index)}`;
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_15603, "name", _p$56);
      const _p$57 = "p";
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_15603, "purpose", _M0FP36vectie14moondesk_2dweb6bridge4call(_p$57, "repeat", [4000]));
      const _p$58 = "e";
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_15603, "example", _M0FP36vectie14moondesk_2dweb6bridge4call(_p$58, "repeat", [7000]));
      return object_15603;
    };
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$33, "from", [_tmp$34, _p$54]);
    let v_stages;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_stages = _ok._0;
    } else {
      return _bind$3;
    }
    const object_15741 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _tmp$35 = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_copy, [v_preset.val]);
    let _tmp$36;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$36 = _ok._0;
    } else {
      return _bind$4;
    }
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$35, "assign", [object_15741, _tmp$36]);
    const _p$55 = "p";
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_p$55, "repeat", [1000]);
    let _tmp$37;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$37 = _ok._0;
    } else {
      return _bind$5;
    }
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_15741, "purpose", _tmp$37);
    const object_15798 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_15798, v_form]);
    const _p$56 = "{{topic}}";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_15798, "template", _p$56);
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_15741, "task_form", object_15798);
    const _p$57 = "moondesk.specialist-composition.v1";
    const _tmp$38 = { _0: "contract", _1: _p$57 };
    const _p$58 = (v_source) => {
      const _tmp$39 = { _0: "source", _1: v_source };
      const _p$59 = "Continue";
      return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$39, { _0: "handoff", _1: _p$59 }], 2));
    };
    const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_stages, "map", [_p$58]);
    let _tmp$39;
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _tmp$39 = _ok._0;
    } else {
      return _bind$6;
    }
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_15741, "composition", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$38, { _0: "stages", _1: _tmp$39 }], 2)));
    const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_harness.val, [_M0FP36vectie14moondesk_2dweb6bridge4list([object_15741])]);
    let v_h;
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      v_h = _ok._0;
    } else {
      return _bind$7;
    }
    const v_c = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "controller");
    const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "open", []);
    let _tmp$40;
    if (_bind$8.$tag === 1) {
      const _ok = _bind$8;
      _tmp$40 = _ok._0;
    } else {
      return _bind$8;
    }
    const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$40, (_cont_param) => {
      let _err;
      _L: {
        const _bind$10 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS858(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS10558State__1(_cont_param, bindings, v_preset, v_csv_file, object_15741, v_h, v_c, _cont, _err_cont));
        let _tmp$41;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$41 = _ok._0;
        } else {
          const _err$2 = _bind$10;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$42 = _tmp$41;
        if (_tmp$42.$tag === 1) {
          const _Some = _tmp$42;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$41;
    if (_bind$9.$tag === 1) {
      const _ok = _bind$9;
      _tmp$41 = _ok._0;
    } else {
      return _bind$9;
    }
    const _tmp$42 = _tmp$41;
    if (_tmp$42.$tag === 1) {
      const _Some = _tmp$42;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS858(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS10558State__1(_payload, bindings, v_preset, v_csv_file, object_15741, v_h, v_c, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$32, [_p$52, _p$53]);
  const _tmp$33 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$54 = "missing Books, capability drift, catalog failures and oversized actual file bytes do not dispatch or erase rows";
  const _p$55 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_harness.val, []);
    let v_h;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_h = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_imported.val, [v_h]);
    let _tmp$34;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$34 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$34, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS859(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS10898State__6(_cont_param, bindings, v_agent, v_preset, v_harness, v_imported, v_copy, v_h, _cont, _err_cont));
        let _tmp$35;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$35 = _ok._0;
        } else {
          const _err$2 = _bind$6;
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
    let _tmp$35;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$35 = _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$36 = _tmp$35;
    if (_tmp$36.$tag === 1) {
      const _Some = _tmp$36;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS859(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS10898State__6(_payload, bindings, v_agent, v_preset, v_harness, v_imported, v_copy, v_h, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$33, [_p$54, _p$55]);
  const _tmp$34 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$56 = "row corrections preserve original cells and literal mapped inputs, including two inputs mapped to one column";
  const _p$57 = () => {
    const _tmp$35 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "parseTaskCsv");
    const _p$58 = "Text\n001.00";
    const v_csv = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$35, [_p$58]);
    const v_original = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_copy, [v_csv]);
    const _p$59 = "$& {{audience}}\n<script>x</script>";
    const _tmp$36 = { _0: "topic", _1: _p$59 };
    const _p$60 = "=1+2";
    const v_corrections = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "0", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$36, { _0: "audience", _1: _p$60 }], 2)) }], 1));
    const v_row = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "inspectTaskCsv"), [v_form, v_csv, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "topic", _1: 0 }, { _0: "audience", _1: 0 }], 2)), v_corrections]), _M0FP36vectie14moondesk_2dweb6bridge4text(0));
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [v_csv, v_original]);
    const _tmp$37 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$38 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "originalValues");
    const _p$61 = "001.00";
    const _tmp$39 = { _0: "topic", _1: _p$61 };
    const _p$62 = "001.00";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$37, "deepEqual", [_tmp$38, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$39, { _0: "audience", _1: _p$62 }], 2))]);
    const _tmp$40 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$41 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "corrected");
    const _p$63 = "topic";
    const _p$64 = "audience";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$40, "deepEqual", [_tmp$41, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$63, _p$64])]);
    const _tmp$42 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$43 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "task");
    const _p$65 = "Compare $& {{audience}}\n<script>x</script> for =1+2. Repeat $& {{audience}}\n<script>x</script>.";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$42, "equal", [_tmp$43, _p$65]);
    const _tmp$44 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _p$66 = () => {
      const _tmp$45 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "inspectTaskCsv");
      const _tmp$46 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "topic", _1: 0 }, { _0: "audience", _1: 0 }], 2));
      const _p$67 = "value";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$45, [v_form, v_csv, _tmp$46, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "0", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "unrecognized", _1: _p$67 }], 1)) }], 1))]);
    };
    const _tmp$45 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$67 = "unknown task input";
    const _p$68 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$44, "throws", [_p$66, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$45, [_p$67, _p$68])]);
    const _tmp$46 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
    const _tmp$47 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "inspectTaskCsv");
    const _tmp$48 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "topic", _1: 0 }, { _0: "audience", _1: 0 }], 2));
    const _p$69 = "\u0000";
    const _tmp$49 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$47, [v_form, v_csv, _tmp$48, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "0", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "topic", _1: _p$69 }], 1)) }], 1))]), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "errors");
    const _p$70 = " ";
    const _tmp$50 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$49, "join", [_p$70]);
    const _tmp$51 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$71 = "Enter topic";
    const _p$72 = "";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$46, "match", [_tmp$50, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$51, [_p$71, _p$72])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$34, [_p$56, _p$57]);
  const _tmp$35 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$58 = "invalid imported row is corrected, explicitly selected and prepared exactly once without changing the CSV or saved creator";
  const _p$59 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_harness.val, []);
    let v_h;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_h = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$36 = v_imported.val;
    const _p$60 = "Subject,Reader\nGood,Owner\n,Founder";
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$36, [v_h, _p$60]);
    let _tmp$37;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$37 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$37, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS860(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS12228State__5(_cont_param, bindings, v_preset, v_copy, v_h, _cont, _err_cont));
        let _tmp$38;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$38 = _ok._0;
        } else {
          const _err$2 = _bind$6;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$39 = _tmp$38;
        if (_tmp$39.$tag === 1) {
          const _Some = _tmp$39;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$38;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$38 = _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$39 = _tmp$38;
    if (_tmp$39.$tag === 1) {
      const _Some = _tmp$39;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS860(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS12228State__5(_payload, bindings, v_preset, v_copy, v_h, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$35, [_p$58, _p$59]);
  const _tmp$36 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$60 = "edit and reset invalidate the selected brief; cancelled edits retain only previously applied corrections";
  const _p$61 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_harness.val, []);
    let v_h;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_h = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_imported.val, [v_h]);
    let _tmp$37;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$37 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$37, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS861(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS13398State__3(_cont_param, bindings, v_h, _cont, _err_cont));
        let _tmp$38;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$38 = _ok._0;
        } else {
          const _err$2 = _bind$6;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$39 = _tmp$38;
        if (_tmp$39.$tag === 1) {
          const _Some = _tmp$39;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$38;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$38 = _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$39 = _tmp$38;
    if (_tmp$39.$tag === 1) {
      const _Some = _tmp$39;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS861(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS13398State__3(_payload, bindings, v_h, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$36, [_p$60, _p$61]);
  const _tmp$37 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$62 = "invalid corrections keep editor and original data; row-width errors cannot silently discard or guess cells";
  const _p$63 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_harness.val, []);
    let v_h;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_h = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$38 = v_imported.val;
    const _p$64 = "Subject,Reader\nGood,Owner\n,Founder\nExtra,Reader,secret\nMissing";
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$38, [v_h, _p$64]);
    let _tmp$39;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$39 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$39, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS862(_cont, new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14048State__3(_cont_param, bindings, _err_cont));
        let _tmp$40;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$40 = _ok._0;
        } else {
          const _err$2 = _bind$6;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$41 = _tmp$40;
        if (_tmp$41.$tag === 1) {
          const _Some = _tmp$41;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$40;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$40 = _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$41 = _tmp$40;
    if (_tmp$41.$tag === 1) {
      const _Some = _tmp$41;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS862(_cont, new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14048State__3(_payload, bindings, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$37, [_p$62, _p$63]);
  const _tmp$38 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$64 = "row corrections stay separate from other rows and manual forms; mapping requires an explicit correction reset";
  const _p$65 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_harness.val, []);
    let v_h;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_h = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_imported.val, [v_h]);
    let _tmp$39;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$39 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$39, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS863(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14478State__0(_cont_param, bindings, v_copy));
        let _tmp$40;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$40 = _ok._0;
        } else {
          const _err$2 = _bind$6;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$41 = _tmp$40;
        if (_tmp$41.$tag === 1) {
          const _Some = _tmp$41;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$40;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$40 = _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$41 = _tmp$40;
    if (_tmp$41.$tag === 1) {
      const _Some = _tmp$41;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS863(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14478State__0(_payload, bindings, v_copy));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$38, [_p$64, _p$65]);
  const _tmp$39 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$66 = "Close preserves pending edits and applied corrections, while explicit replacement, revision and reload clear them";
  const _p$67 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_harness.val, []);
    let v_h;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_h = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_imported.val, [v_h]);
    let _tmp$40;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$40 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$40, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS864(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14638State__9(_cont_param, bindings, v_preset, v_csv_file, v_harness, v_imported, v_h, _cont, _err_cont));
        let _tmp$41;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$41 = _ok._0;
        } else {
          const _err$2 = _bind$6;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$42 = _tmp$41;
        if (_tmp$42.$tag === 1) {
          const _Some = _tmp$42;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$41;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$41 = _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$42 = _tmp$41;
    if (_tmp$42.$tag === 1) {
      const _Some = _tmp$42;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS864(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS14638State__9(_payload, bindings, v_preset, v_csv_file, v_harness, v_imported, v_h, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$39, [_p$66, _p$67]);
  const _tmp$40 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$68 = "task-only files and composition snapshots survive corrections; edits cannot leak to exported creator definitions";
  const _p$69 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_stages = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const object_25901 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _tmp$41 = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_copy, [v_preset.val]);
    let _tmp$42;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$42 = _ok._0;
    } else {
      return _bind$3;
    }
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$41, "assign", [object_25901, _tmp$42]);
    const _p$70 = "moondesk.specialist-composition.v1";
    const _tmp$43 = { _0: "contract", _1: _p$70 };
    const object_26007 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _tmp$44 = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_copy, [v_preset.val]);
    let _tmp$45;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$45 = _ok._0;
    } else {
      return _bind$4;
    }
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$44, "assign", [object_26007, _tmp$45]);
    const _p$71 = "first";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_26007, "id", _p$71);
    const _p$72 = "First";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_26007, "name", _p$72);
    const _tmp$46 = { _0: "source", _1: object_26007 };
    const _p$73 = "Cited findings";
    const _tmp$47 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$46, { _0: "handoff", _1: _p$73 }], 2));
    const object_26099 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _tmp$48 = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_copy, [v_preset.val]);
    let _tmp$49;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$49 = _ok._0;
    } else {
      return _bind$5;
    }
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$48, "assign", [object_26099, _tmp$49]);
    const _p$74 = "second";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_26099, "id", _p$74);
    const _p$75 = "Second";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_26099, "name", _p$75);
    const _tmp$50 = { _0: "source", _1: object_26099 };
    const _p$76 = "Final review";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_25901, "composition", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$43, { _0: "stages", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$47, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$50, { _0: "handoff", _1: _p$76 }], 2))]) }], 2)));
    const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_harness.val, [_M0FP36vectie14moondesk_2dweb6bridge4list([object_25901])]);
    let v_h;
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      v_h = _ok._0;
    } else {
      return _bind$6;
    }
    const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_imported.val, [v_h]);
    let _tmp$51;
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      _tmp$51 = _ok._0;
    } else {
      return _bind$7;
    }
    const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$51, (_cont_param) => {
      let _err;
      _L: {
        const _bind$9 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS865(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS16228State__3(_cont_param, bindings, v_preset, v_csv_file, v_copy, v_stages, v_h, _cont, _err_cont));
        let _tmp$52;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$52 = _ok._0;
        } else {
          const _err$2 = _bind$9;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$53 = _tmp$52;
        if (_tmp$53.$tag === 1) {
          const _Some = _tmp$53;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$52;
    if (_bind$8.$tag === 1) {
      const _ok = _bind$8;
      _tmp$52 = _ok._0;
    } else {
      return _bind$8;
    }
    const _tmp$53 = _tmp$52;
    if (_tmp$53.$tag === 1) {
      const _Some = _tmp$53;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS865(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS16228State__3(_payload, bindings, v_preset, v_csv_file, v_copy, v_stages, v_h, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$40, [_p$68, _p$69]);
  const _tmp$41 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$70 = "corrected tasks retain Book checks, recover from bridge rejection and reject late mutation of reviewed corrections";
  const _p$71 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_harness.val, []);
    let v_h;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_h = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_imported.val, [v_h]);
    let _tmp$42;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$42 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$42, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS866(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS16878State__4(_cont_param, bindings, v_agent, v_h, _cont, _err_cont));
        let _tmp$43;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$43 = _ok._0;
        } else {
          const _err$2 = _bind$6;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$44 = _tmp$43;
        if (_tmp$44.$tag === 1) {
          const _Some = _tmp$44;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$43;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$43 = _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$44 = _tmp$43;
    if (_tmp$44.$tag === 1) {
      const _Some = _tmp$44;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS866(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS16878State__4(_payload, bindings, v_agent, v_h, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$41, [_p$70, _p$71]);
  const _tmp$42 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$72 = "corrected row validation still enforces filled task and complete brief limits";
  const _p$73 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const object_28661 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _tmp$43 = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_copy, [v_preset.val]);
    let _tmp$44;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$44 = _ok._0;
    } else {
      return _bind$3;
    }
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$43, "assign", [object_28661, _tmp$44]);
    const object_28691 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_28691, v_form]);
    const _p$74 = "{{topic}}{{topic}}{{topic}}";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_28691, "template", _p$74);
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_28661, "task_form", object_28691);
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_harness.val, [_M0FP36vectie14moondesk_2dweb6bridge4list([object_28661])]);
    let v_h;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      v_h = _ok._0;
    } else {
      return _bind$4;
    }
    const v_c = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "controller");
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "open", []);
    let _tmp$45;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$45 = _ok._0;
    } else {
      return _bind$5;
    }
    const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$45, (_cont_param) => {
      let _err;
      _L: {
        const _bind$7 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS867(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS17658State__3(_cont_param, bindings, v_preset, v_csv_file, v_harness, v_form, v_copy, v_c, _cont, _err_cont));
        let _tmp$46;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$46 = _ok._0;
        } else {
          const _err$2 = _bind$7;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$47 = _tmp$46;
        if (_tmp$47.$tag === 1) {
          const _Some = _tmp$47;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$46;
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _tmp$46 = _ok._0;
    } else {
      return _bind$6;
    }
    const _tmp$47 = _tmp$46;
    if (_tmp$47.$tag === 1) {
      const _Some = _tmp$47;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS867(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS17658State__3(_payload, bindings, v_preset, v_csv_file, v_harness, v_form, v_copy, v_c, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$42, [_p$72, _p$73]);
  const _tmp$43 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$74 = "overlong imported field can be shortened, while pending catalog preparation locks row correction actions";
  const _p$75 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_deferred, []);
    let v_wait;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_wait = _ok._0;
    } else {
      return _bind$3;
    }
    const v_waiting = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
    const _tmp$44 = v_harness.val;
    const _tmp$45 = _M0FP36vectie14moondesk_2dweb6bridge4list([v_preset.val]);
    const _p$76 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_waiting.val)) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge3get(v_wait, "promise")));
      } else {
        const _tmp$46 = { _0: "ok", _1: true };
        const _p$77 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$3, _err_cont$3) => {
          const _p$78 = "moonsuite.agent-catalog.v1";
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "contract_id", _1: _p$78 }, { _0: "ok", _1: true }, { _0: "agents", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([v_agent.val]) }], 3))));
        });
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$46, { _0: "json", _1: _p$77 }], 2))));
      }
    });
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$44, [_tmp$45, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "fetch", _1: _p$76 }], 1))]);
    let v_h;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      v_h = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$46 = v_imported.val;
    const _p$77 = "Subject,Reader\nGood,Owner\n";
    const _p$78 = "x";
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_p$78, "repeat", [4001]);
    let _tmp$47;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$47 = _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$48 = _M0FP36vectie14moondesk_2dweb6bridge3add(_p$77, _tmp$47);
    const _p$79 = ",Founder";
    const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$46, [v_h, _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$48, _p$79)]);
    let _tmp$49;
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _tmp$49 = _ok._0;
    } else {
      return _bind$6;
    }
    const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$49, (_cont_param) => {
      let _err;
      _L: {
        const _bind$8 = _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS18348State__3(_cont_param, bindings, v_agent, v_wait, v_waiting, v_h, _cont, _err_cont));
        let _tmp$50;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$50 = _ok._0;
        } else {
          const _err$2 = _bind$8;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$51 = _tmp$50;
        if (_tmp$51.$tag === 1) {
          const _Some = _tmp$51;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$50;
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      _tmp$50 = _ok._0;
    } else {
      return _bind$7;
    }
    const _tmp$51 = _tmp$50;
    if (_tmp$51.$tag === 1) {
      const _Some = _tmp$51;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs74_24vectie_2fmoondesk_2dweb_2fspecialist__task__csv__test__mjs_2einitializeL5StateS18348State__3(_payload, bindings, v_agent, v_wait, v_waiting, v_h, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$43, [_p$74, _p$75]);
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moondesk_2dweb32specialist__task__csv__test__mjs10initialize({meta: import.meta, "test": deskImport0["default"], "assert": deskImport1["default"], "readFileSync": deskImport2["readFileSync"], "parseTaskCsv": deskImport3["parseTaskCsv"], "inspectTaskCsv": deskImport3["inspectTaskCsv"], "taskCsvLimits": deskImport3["taskCsvLimits"], "createSpecialistController": deskImport4["createSpecialistController"], "specialistStorageKeyFor": deskImport4["specialistStorageKeyFor"], "specialistBrief": deskImport4["specialistBrief"]});
