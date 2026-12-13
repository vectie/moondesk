// Generated from ui/desk-web/specialist_task_batch_test_mjs/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "node:test"
import * as deskImport1 from "node:assert/strict"
import * as deskImport2 from "node:fs"
import * as deskImport3 from "./specialist-builder.js"
import * as deskImport4 from "./specialist-task-batch.js"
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
function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok.prototype.$tag = 1;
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
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS2148State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS2148State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS2148State__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS2148State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS2538State__0(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS2538State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS2538State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS2538State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS2538State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS2538State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS2538State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS2538State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS2538State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS2538State__4.prototype.$tag = 4;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS3498State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS3498State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS3498State__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS3498State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS3498State__2(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS3498State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS3498State__3(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS3498State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS4298State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS4298State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS4298State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS4298State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS4298State__2(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS4298State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS4298State__3(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS4298State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS5008State__0(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS5008State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS5008State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS5008State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS5009_2afor__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS5009_2afor__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS5008State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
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
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS5008State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS5008State__4(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS5008State__4.prototype.$tag = 4;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS5818State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS5818State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS5819_2afor__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS5819_2afor__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS5818State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS5818State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS5818State__3(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS5818State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS6358State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS6358State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS6359_2afor__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS6359_2afor__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS6358State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS6358State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS6358State__3(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS6358State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS6918State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS6918State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS6918State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS6918State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS6918State__2(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS6918State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS7468State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS7468State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS7468State__1(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS7468State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS7468State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS7468State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS7468State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS7468State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS7468State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS7468State__4.prototype.$tag = 4;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS8408State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS8408State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS8409_2afor__1(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS8409_2afor__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS8408State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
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
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS8408State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS8408State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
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
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS8408State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS9018State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS9018State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS9018State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS9018State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS9018State__2(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS9018State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS9538State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS9538State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS9538State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS9538State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS9538State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS9538State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS9538State__3(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS9538State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS9538State__4(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS9538State__4.prototype.$tag = 4;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS9538State__5(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS9538State__5.prototype.$tag = 5;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS9538State__6(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS9538State__6.prototype.$tag = 6;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS9538State__7(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS9538State__7.prototype.$tag = 7;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS9538State__8(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS9538State__8.prototype.$tag = 8;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS11258State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS11258State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS11258State__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS11258State__1.prototype.$tag = 1;
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS1988State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS1988State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS4128State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS4128State__0.prototype.$tag = 0;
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
function _M0FP36vectie14moondesk_2dweb6bridge11alternative(item, f) {
  return _M0FP36vectie14moondesk_2dweb6bridge5truth(item) ? item : f();
}
function _M0FP36vectie14moondesk_2dweb6bridge8or__else(item, f) {
  return _M0FP36vectie14moondesk_2dweb6bridge7present(item) ? item : f();
}
function _M0FP36vectie14moondesk_2dweb6bridge9defaultedHRPC15error5Error(item, f) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(item) ? f() : new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(item);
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
function _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS791(_state) {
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
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS791(new _M0DTP36vectie14moondesk_2dweb6bridge42_24vectie_2fmoondesk_2dweb_2fbridge_2ewaitL5StateS2008State__0(_cont_param));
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
    return _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS791(new _M0DTP36vectie14moondesk_2dweb6bridge42_24vectie_2fmoondesk_2dweb_2fbridge_2ewaitL5StateS2008State__0(_payload));
  } else {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  }
}
function _M0FP36vectie14moondesk_2dweb6bridge6reject(error) {
  return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Promise"), "reject", [error]);
}
function _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS810(_state) {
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
          const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS810(new _M0DTP36vectie14moondesk_2dweb6bridge45_24vectie_2fmoondesk_2dweb_2fbridge_2epromiseL5StateS21412_2atry_2f151(_cont_param));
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
    return _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS810(new _M0DTP36vectie14moondesk_2dweb6bridge45_24vectie_2fmoondesk_2dweb_2fbridge_2epromiseL5StateS21412_2atry_2f151(_err));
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
function _M0FP36vectie14moondesk_2dweb6bridge6remove(target, key) {
  return _M0FP36vectie14moondesk_2dweb6bridge7present(target) ? _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Reflect"), "deleteProperty", [target, key]) : true;
}
function _M0FP36vectie14moondesk_2dweb6bridge13checked__call(target, key, args) {
  return _M0FP36vectie14moondesk_2dweb6bridge7checked(() => _M0FP36vectie14moondesk_2dweb6bridge4call(target, key, args));
}
function _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(target, args) {
  return _M0FP36vectie14moondesk_2dweb6bridge7checked(() => _M0FP36vectie14moondesk_2dweb6bridge9construct(target, args));
}
function _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS854(_state) {
  const _State_0 = _state;
  const v_id = _State_0._2;
  const v_h = _State_0._1;
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "reopen", [v_id]);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c")));
}
function _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS855(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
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
      const _p$2 = "topic";
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "mapTaskCsv", [_p$2, 1]);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _p$3 = "audience";
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "mapTaskCsv", [_p$3, 0]);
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
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "beginTaskCsvRowEdit", [0]);
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _ok._0;
      } else {
        return _bind$7;
      }
      const _p$4 = "topic";
      const _p$5 = "<b>literal</b> $& {{audience}}";
      const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "editTaskCsvRowInput", [_p$4, _p$5]);
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _ok._0;
      } else {
        return _bind$8;
      }
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "applyTaskCsvRowEdit", []);
      let _tmp$4;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$4 = _ok._0;
      } else {
        return _bind$9;
      }
      const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "equal", [_tmp$4, true]);
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _ok._0;
      } else {
        return _bind$10;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(v_h));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._6;
      const _cont = _State_1._5;
      const v_source = _State_1._4;
      const v_h = _State_1._3;
      const v_file = _State_1._2;
      const bindings = _State_1._1;
      const _cont_param = _State_1._0;
      const _arg = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$3 = v_file.val;
      const _p$2 = "original.csv";
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [v_source, _p$2]);
      let _tmp$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$4 = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "importTaskCsv", [_tmp$4]);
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
          const _bind$6 = _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS855(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS2148State__0(_cont_param$2, bindings, v_h, _cont_param, _arg));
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
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS2148State__0(_payload, bindings, v_h, _cont_param, _arg);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS856(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _arg = _State_0._7;
        const v_resumed = _State_0._6;
        const v_fresh = _State_0._5;
        const v_expected = _State_0._4;
        const v_original = _State_0._3;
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
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_fresh, "dispatches"), "length"), 1]);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_fresh, "dispatches"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), _M0FP36vectie14moondesk_2dweb6bridge4text(0));
        const _p$2 = "prepare-specialist";
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "equal", [_tmp$4, _p$2]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_fresh, "dispatches"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), _M0FP36vectie14moondesk_2dweb6bridge4text(2)), v_expected]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _p$3 = "specialist-error";
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_fresh, "dispatches"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), _M0FP36vectie14moondesk_2dweb6bridge4text(3))]);
        let _tmp$6;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$6 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$7 = { _0: "request_id", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$6, "request_id") };
        const _p$4 = "Finish unsent Code work first.";
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "stringify", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, { _0: "message", _1: _p$4 }], 2))]);
        let _tmp$8;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$8 = _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_resumed, "receive", [_p$3, _tmp$8]);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_resumed, "state"), "status");
        const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$5 = "unsent Code";
        const _p$6 = "";
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$9, "match", [_tmp$10, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$11, [_p$5, _p$6])]);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_resumed, "state"), "csv"), "corrections"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_original, "corrections")]);
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "writes"), _M0FP36vectie14moondesk_2dweb6bridge4list([])]);
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_fresh, "writes"), _M0FP36vectie14moondesk_2dweb6bridge4list([])]);
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "dispatches"), _M0FP36vectie14moondesk_2dweb6bridge4list([])]);
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _ok._0;
        } else {
          return _bind$14;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _arg$2 = _State_1._9;
        const _err_cont = _State_1._8;
        const _cont = _State_1._7;
        const v_resumed$2 = _State_1._6;
        const v_fresh$2 = _State_1._5;
        const v_expected$2 = _State_1._4;
        const v_original$2 = _State_1._3;
        const v_h$2 = _State_1._2;
        const bindings$2 = _State_1._1;
        const _cont_param$2 = _State_1._0;
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$2, "equal", [_cont_param$2, false]);
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _ok._0;
        } else {
          return _bind$15;
        }
        const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_resumed$2, "inspectTaskCsv", []);
        let _tmp$13;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$13 = _ok._0;
        } else {
          return _bind$16;
        }
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$12, "equal", [_tmp$13, true]);
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _ok._0;
        } else {
          return _bind$17;
        }
        const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_resumed$2, "state"), "csv"), "inspected"), _M0FP36vectie14moondesk_2dweb6bridge4text(2)), "errors");
        const _p$7 = " ";
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$15, "join", [_p$7]);
        let _tmp$16;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$16 = _ok._0;
        } else {
          return _bind$18;
        }
        const _tmp$17 = _tmp$16;
        const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$8 = "Expected 3 cells";
        const _p$9 = "";
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$14, "match", [_tmp$17, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$18, [_p$8, _p$9])]);
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _ok._0;
        } else {
          return _bind$19;
        }
        const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_resumed$2, "state"), "csv"), "inspected"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "originalValues"), "topic");
        const _p$10 = "";
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$19, "equal", [_tmp$20, _p$10]);
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _ok._0;
        } else {
          return _bind$20;
        }
        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_resumed$2, "selectTaskCsvRow", [0]);
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _ok._0;
        } else {
          return _bind$21;
        }
        const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_resumed$2, "state"), "csv"), "inspected"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "brief"), v_expected$2]);
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _ok._0;
        } else {
          return _bind$22;
        }
        const _arg$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_resumed$2, "prepareTaskCsvRow", []);
        let _tmp$21;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _tmp$21 = _ok._0;
        } else {
          return _bind$23;
        }
        const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$21, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$25 = _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS856(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS2538State__0(_cont_param$3, bindings$2, v_h$2, v_original$2, v_expected$2, v_fresh$2, v_resumed$2, _arg$3));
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
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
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
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS2538State__0(_payload, bindings$2, v_h$2, v_original$2, v_expected$2, v_fresh$2, v_resumed$2, _arg$3);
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
        const v_resumed$3 = _State_2._6;
        const v_fresh$3 = _State_2._5;
        const v_expected$3 = _State_2._4;
        const v_original$3 = _State_2._3;
        const v_h$3 = _State_2._2;
        const bindings$3 = _State_2._1;
        const _cont_param$3 = _State_2._0;
        const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$4, "equal", [_cont_param$3, true]);
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _ok._0;
        } else {
          return _bind$25;
        }
        const _bind$26 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_resumed$3, "state"), "csv"), "rows"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_original$3, "rows")]);
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _ok._0;
        } else {
          return _bind$26;
        }
        const _bind$27 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_resumed$3, "state"), "csv"), "headers"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_original$3, "headers")]);
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          _ok._0;
        } else {
          return _bind$27;
        }
        const _bind$28 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_resumed$3, "state"), "csv"), "inspected"), _M0FP36vectie14moondesk_2dweb6bridge4list([])]);
        if (_bind$28.$tag === 1) {
          const _ok = _bind$28;
          _ok._0;
        } else {
          return _bind$28;
        }
        const _bind$29 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_resumed$3, "state"), "csv"), "selected"), _M0FP36vectie14moondesk_2dweb6bridge11null__value]);
        if (_bind$29.$tag === 1) {
          const _ok = _bind$29;
          _ok._0;
        } else {
          return _bind$29;
        }
        const _arg$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
        const _bind$30 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_resumed$3, "prepareTaskCsvRow", []);
        let _tmp$24;
        if (_bind$30.$tag === 1) {
          const _ok = _bind$30;
          _tmp$24 = _ok._0;
        } else {
          return _bind$30;
        }
        const _bind$31 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$24, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$32 = _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS856(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS2538State__1(_cont_param$4, bindings$3, v_h$3, v_original$3, v_expected$3, v_fresh$3, v_resumed$3, _cont$2, _err_cont$2, _arg$5));
            let _tmp$25;
            if (_bind$32.$tag === 1) {
              const _ok = _bind$32;
              _tmp$25 = _ok._0;
            } else {
              const _err$2 = _bind$32;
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
        if (_bind$31.$tag === 1) {
          const _ok = _bind$31;
          _tmp$25 = _ok._0;
        } else {
          return _bind$31;
        }
        const _tmp$26 = _tmp$25;
        if (_tmp$26.$tag === 1) {
          const _Some = _tmp$26;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS2538State__1(_payload, bindings$3, v_h$3, v_original$3, v_expected$3, v_fresh$3, v_resumed$3, _cont$2, _err_cont$2, _arg$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._9;
        const _cont$3 = _State_3._8;
        const v_fresh$4 = _State_3._7;
        const v_packet = _State_3._6;
        const v_expected$4 = _State_3._5;
        const v_original$4 = _State_3._4;
        const v_h$4 = _State_3._3;
        const v_file = _State_3._2;
        const bindings$4 = _State_3._1;
        const _cont_param$4 = _State_3._0;
        const _arg$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
        const _bind$32 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_file.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_packet, "content")]);
        let _tmp$27;
        if (_bind$32.$tag === 1) {
          const _ok = _bind$32;
          _tmp$27 = _ok._0;
        } else {
          return _bind$32;
        }
        const _bind$33 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$4, "importTaskCheckpoint", [_tmp$27]);
        let _tmp$28;
        if (_bind$33.$tag === 1) {
          const _ok = _bind$33;
          _tmp$28 = _ok._0;
        } else {
          return _bind$33;
        }
        const _bind$34 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$28, (_cont_param$5) => {
          let _err;
          _L$2: {
            const _bind$35 = _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS856(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS2538State__2(_cont_param$5, bindings$4, v_h$4, v_original$4, v_expected$4, v_fresh$4, _cont_param$4, _cont$3, _err_cont$3, _arg$6));
            let _tmp$29;
            if (_bind$35.$tag === 1) {
              const _ok = _bind$35;
              _tmp$29 = _ok._0;
            } else {
              const _err$2 = _bind$35;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$30 = _tmp$29;
            if (_tmp$30.$tag === 1) {
              const _Some = _tmp$30;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$29;
        if (_bind$34.$tag === 1) {
          const _ok = _bind$34;
          _tmp$29 = _ok._0;
        } else {
          return _bind$34;
        }
        const _tmp$30 = _tmp$29;
        if (_tmp$30.$tag === 1) {
          const _Some = _tmp$30;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS2538State__2(_payload, bindings$4, v_h$4, v_original$4, v_expected$4, v_fresh$4, _cont_param$4, _cont$3, _err_cont$3, _arg$6);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._9;
        const _cont$4 = _State_4._8;
        const v_c = _State_4._7;
        const v_copy = _State_4._6;
        const v_open = _State_4._5;
        const v_setup = _State_4._4;
        const v_file$2 = _State_4._3;
        const v_creator = _State_4._2;
        const bindings$5 = _State_4._1;
        const _cont_param$5 = _State_4._0;
        v_c.val = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$5, "c");
        const _bind$35 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_copy, [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c.val, "state"), "csv")]);
        let v_original$5;
        if (_bind$35.$tag === 1) {
          const _ok = _bind$35;
          v_original$5 = _ok._0;
        } else {
          return _bind$35;
        }
        const _tmp$31 = v_c.val;
        const _p$11 = "topic";
        const _p$12 = "manual-private";
        const _bind$36 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$31, "editTaskInput", [_p$11, _p$12]);
        if (_bind$36.$tag === 1) {
          const _ok = _bind$36;
          _ok._0;
        } else {
          return _bind$36;
        }
        const _tmp$32 = v_c.val;
        const _p$13 = "audience";
        const _p$14 = "manual-reader";
        const _bind$37 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$32, "editTaskInput", [_p$13, _p$14]);
        if (_bind$37.$tag === 1) {
          const _ok = _bind$37;
          _ok._0;
        } else {
          return _bind$37;
        }
        const _bind$38 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c.val, "selectTaskCsvRow", [0]);
        if (_bind$38.$tag === 1) {
          const _ok = _bind$38;
          _ok._0;
        } else {
          return _bind$38;
        }
        const v_expected$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c.val, "state"), "csv"), "inspected"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "brief");
        const _bind$39 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c.val, "exportTaskCheckpoint", []);
        let v_packet$2;
        if (_bind$39.$tag === 1) {
          const _ok = _bind$39;
          v_packet$2 = _ok._0;
        } else {
          return _bind$39;
        }
        const _bind$40 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_packet$2, "content")]);
        let v_data;
        if (_bind$40.$tag === 1) {
          const _ok = _bind$40;
          v_data = _ok._0;
        } else {
          return _bind$40;
        }
        const _bind$41 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_data, "contract"), _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "taskBatchContract")]);
        if (_bind$41.$tag === 1) {
          const _ok = _bind$41;
          _ok._0;
        } else {
          return _bind$41;
        }
        const _tmp$33 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert");
        const _tmp$34 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_packet$2, "filename");
        const _p$15 = "Analyst-r4.creator-tasks.json";
        const _bind$42 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$33, "equal", [_tmp$34, _p$15]);
        if (_bind$42.$tag === 1) {
          const _ok = _bind$42;
          _ok._0;
        } else {
          return _bind$42;
        }
        const _bind$43 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_data, "csv"), "source"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_original$5, "source")]);
        if (_bind$43.$tag === 1) {
          const _ok = _bind$43;
          _ok._0;
        } else {
          return _bind$43;
        }
        const _bind$44 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_data, "mapping"), _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "topic", _1: 1 }, { _0: "audience", _1: 0 }], 2))]);
        if (_bind$44.$tag === 1) {
          const _ok = _bind$44;
          _ok._0;
        } else {
          return _bind$44;
        }
        const _bind$45 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_data, "corrections"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_original$5, "corrections")]);
        if (_bind$45.$tag === 1) {
          const _ok = _bind$45;
          _ok._0;
        } else {
          return _bind$45;
        }
        const _bind$46 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_data, "creator"), v_creator.val]);
        if (_bind$46.$tag === 1) {
          const _ok = _bind$46;
          _ok._0;
        } else {
          return _bind$46;
        }
        const _tmp$35 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert");
        const _tmp$36 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_packet$2, "content");
        const _tmp$37 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$16 = "manual-private|manual-reader|inspected|selected|pending|prepared|batch-library";
        const _p$17 = "";
        const _bind$47 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$35, "doesNotMatch", [_tmp$36, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$37, [_p$16, _p$17])]);
        if (_bind$47.$tag === 1) {
          const _ok = _bind$47;
          _ok._0;
        } else {
          return _bind$47;
        }
        const _bind$48 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_setup.val, [_M0FP36vectie14moondesk_2dweb6bridge4list([]), _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "storage", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$5, "storage") }], 1))]);
        let v_fresh$5;
        if (_bind$48.$tag === 1) {
          const _ok = _bind$48;
          v_fresh$5 = _ok._0;
        } else {
          return _bind$48;
        }
        const _bind$49 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_open.val, [v_fresh$5]);
        let _tmp$38;
        if (_bind$49.$tag === 1) {
          const _ok = _bind$49;
          _tmp$38 = _ok._0;
        } else {
          return _bind$49;
        }
        const _bind$50 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$38, (_cont_param$6) => {
          let _err;
          _L$2: {
            const _bind$51 = _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS856(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS2538State__3(_cont_param$6, bindings$5, v_file$2, _cont_param$5, v_original$5, v_expected$5, v_packet$2, v_fresh$5, _cont$4, _err_cont$4));
            let _tmp$39;
            if (_bind$51.$tag === 1) {
              const _ok = _bind$51;
              _tmp$39 = _ok._0;
            } else {
              const _err$2 = _bind$51;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$40 = _tmp$39;
            if (_tmp$40.$tag === 1) {
              const _Some = _tmp$40;
              const _payload = _Some._0;
              _cont$4(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$39;
        if (_bind$50.$tag === 1) {
          const _ok = _bind$50;
          _tmp$39 = _ok._0;
        } else {
          return _bind$50;
        }
        const _tmp$40 = _tmp$39;
        if (_tmp$40.$tag === 1) {
          const _Some = _tmp$40;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS2538State__3(_payload, bindings$5, v_file$2, _cont_param$5, v_original$5, v_expected$5, v_packet$2, v_fresh$5, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS857(_state) {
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
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "dispatches"), _M0FP36vectie14moondesk_2dweb6bridge4list([])]);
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
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$2, "equal", [_cont_param$2, true]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c, "state"), "csv"), "mapping"), _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "topic", _1: 0 }], 1))]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "inspectTaskCsv", []);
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
        const _p$2 = "audience";
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "mapTaskCsv", [_p$2, 1]);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "inspectTaskCsv", []);
        let _tmp$6;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$6 = _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "equal", [_tmp$6, true]);
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c, "state"), "csv"), "inspected");
        const _p$3 = (v_row) => {
          const _p$4 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "errors"), "length"), 0, ">");
          return _p$4;
        };
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$8, "every", [_p$3]);
        let _tmp$9;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$9 = _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$7, "equal", [_tmp$9, true]);
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _ok._0;
        } else {
          return _bind$13;
        }
        const _arg$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c, "prepareTaskCsvRow", []);
        let _tmp$10;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$10 = _ok._0;
        } else {
          return _bind$14;
        }
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$10, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$16 = _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS857(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS3498State__0(_cont_param$3, bindings$2, v_h$2, _arg$3));
            let _tmp$11;
            if (_bind$16.$tag === 1) {
              const _ok = _bind$16;
              _tmp$11 = _ok._0;
            } else {
              const _err$2 = _bind$16;
              _err = _err$2._0;
              break _L$2;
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
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$11 = _ok._0;
        } else {
          return _bind$15;
        }
        const _tmp$12 = _tmp$11;
        if (_tmp$12.$tag === 1) {
          const _Some = _tmp$12;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS3498State__0(_payload, bindings$2, v_h$2, _arg$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._6;
        const _cont$2 = _State_2._5;
        const v_c$2 = _State_2._4;
        const v_h$3 = _State_2._3;
        const v_file = _State_2._2;
        const bindings$3 = _State_2._1;
        const _p$4 = "topic";
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$2, "mapTaskCsv", [_p$4, 0]);
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _ok._0;
        } else {
          return _bind$16;
        }
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$2, "exportTaskCheckpoint", []);
        let v_packet;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          v_packet = _ok._0;
        } else {
          return _bind$17;
        }
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$2, "clearTaskCsv", []);
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _ok._0;
        } else {
          return _bind$18;
        }
        const _arg$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_file.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_packet, "content")]);
        let _tmp$13;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _tmp$13 = _ok._0;
        } else {
          return _bind$19;
        }
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$2, "importTaskCheckpoint", [_tmp$13]);
        let _tmp$14;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _tmp$14 = _ok._0;
        } else {
          return _bind$20;
        }
        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$14, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$22 = _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS857(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS3498State__1(_cont_param$3, bindings$3, v_h$3, v_c$2, _cont$2, _err_cont$2, _arg$4));
            let _tmp$15;
            if (_bind$22.$tag === 1) {
              const _ok = _bind$22;
              _tmp$15 = _ok._0;
            } else {
              const _err$2 = _bind$22;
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
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _tmp$15 = _ok._0;
        } else {
          return _bind$21;
        }
        const _tmp$16 = _tmp$15;
        if (_tmp$16.$tag === 1) {
          const _Some = _tmp$16;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS3498State__1(_payload, bindings$3, v_h$3, v_c$2, _cont$2, _err_cont$2, _arg$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._5;
        const _cont$3 = _State_3._4;
        const v_h$4 = _State_3._3;
        const v_file$2 = _State_3._2;
        const bindings$4 = _State_3._1;
        const _cont_param$3 = _State_3._0;
        const _tmp$17 = v_file$2.val;
        const _p$5 = "A,B\n,\n";
        const _p$6 = "x";
        const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_p$6, "repeat", [4001]);
        let _tmp$18;
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _tmp$18 = _ok._0;
        } else {
          return _bind$22;
        }
        const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3add(_p$5, _tmp$18);
        const _p$7 = ",reader";
        const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$19, _p$7);
        const _p$8 = "unfinished.csv";
        const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$17, [_tmp$20, _p$8]);
        let _tmp$21;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _tmp$21 = _ok._0;
        } else {
          return _bind$23;
        }
        const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$3, "importTaskCsv", [_tmp$21]);
        let _tmp$22;
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _tmp$22 = _ok._0;
        } else {
          return _bind$24;
        }
        const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$22, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$26 = _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS857(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS3498State__2(_cont_param$4, bindings$4, v_file$2, v_h$4, _cont_param$3, _cont$3, _err_cont$3));
            let _tmp$23;
            if (_bind$26.$tag === 1) {
              const _ok = _bind$26;
              _tmp$23 = _ok._0;
            } else {
              const _err$2 = _bind$26;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$24 = _tmp$23;
            if (_tmp$24.$tag === 1) {
              const _Some = _tmp$24;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$23;
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _tmp$23 = _ok._0;
        } else {
          return _bind$25;
        }
        const _tmp$24 = _tmp$23;
        if (_tmp$24.$tag === 1) {
          const _Some = _tmp$24;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS3498State__2(_payload, bindings$4, v_file$2, v_h$4, _cont_param$3, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS858(_state) {
  const _State_0 = _state;
  const v_c = _State_0._3;
  const v_copy = _State_0._2;
  const bindings = _State_0._1;
  const _cont_param = _State_0._0;
  v_c.val = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "c");
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_copy, [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c.val, "state"), "csv")]);
  let v_before;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    v_before = _ok._0;
  } else {
    return _bind$3;
  }
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c.val, "beginTaskCsvRowEdit", [0]);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  const _tmp$2 = v_c.val;
  const _p$2 = "topic";
  const _p$3 = "not applied";
  const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$2, "editTaskCsvRowInput", [_p$2, _p$3]);
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _ok._0;
  } else {
    return _bind$5;
  }
  const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c.val, "exportTaskCheckpoint", []);
  let _tmp$4;
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _tmp$4 = _ok._0;
  } else {
    return _bind$6;
  }
  const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "equal", [_tmp$4, false]);
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _ok._0;
  } else {
    return _bind$7;
  }
  const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c.val, "state"), "status");
  const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
  const _p$4 = "Apply or cancel";
  const _p$5 = "";
  const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "match", [_tmp$6, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$7, [_p$4, _p$5])]);
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    _ok._0;
  } else {
    return _bind$8;
  }
  const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c.val, "cancelTaskCsvRowEdit", []);
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    _ok._0;
  } else {
    return _bind$9;
  }
  const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c.val, "state"), "csv"), "corrections"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_before, "corrections")]);
  if (_bind$10.$tag === 1) {
    const _ok = _bind$10;
    _ok._0;
  } else {
    return _bind$10;
  }
  const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _tmp$9 = v_c.val;
  const _p$6 = () => {
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
    const _p$7 = "Download unavailable";
    return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$10, [_p$7]));
  };
  const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$9, "exportTaskCheckpoint", [_p$6]);
  let _tmp$10;
  if (_bind$11.$tag === 1) {
    const _ok = _bind$11;
    _tmp$10 = _ok._0;
  } else {
    return _bind$11;
  }
  const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$8, "equal", [_tmp$10, false]);
  if (_bind$12.$tag === 1) {
    const _ok = _bind$12;
    _ok._0;
  } else {
    return _bind$12;
  }
  const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c.val, "state"), "status");
  const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
  const _p$7 = "Download unavailable";
  const _p$8 = "";
  const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$11, "match", [_tmp$12, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$13, [_p$7, _p$8])]);
  if (_bind$13.$tag === 1) {
    const _ok = _bind$13;
    _ok._0;
  } else {
    return _bind$13;
  }
  const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c.val, "state"), "csv"), "corrections"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_before, "corrections")]);
  if (_bind$14.$tag === 1) {
    const _ok = _bind$14;
    _ok._0;
  } else {
    return _bind$14;
  }
  const v_packets = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
  const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _tmp$15 = v_c.val;
  const _p$9 = (v_packet) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_packets, "push", [v_packet]);
  const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$15, "exportTaskCheckpoint", [_p$9]);
  let _tmp$16;
  if (_bind$15.$tag === 1) {
    const _ok = _bind$15;
    _tmp$16 = _ok._0;
  } else {
    return _bind$15;
  }
  const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$14, "ok", [_tmp$16]);
  if (_bind$16.$tag === 1) {
    const _ok = _bind$16;
    _ok._0;
  } else {
    return _bind$16;
  }
  const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_packets, "length"), 1]);
  if (_bind$17.$tag === 1) {
    const _ok = _bind$17;
    _ok._0;
  } else {
    return _bind$17;
  }
  const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c.val, "state"), "status");
  const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
  const _p$10 = "download requested";
  const _p$11 = "";
  const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$17, "match", [_tmp$18, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$19, [_p$10, _p$11])]);
  if (_bind$18.$tag === 1) {
    const _ok = _bind$18;
    _ok._0;
  } else {
    return _bind$18;
  }
  const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c.val, "state"), "status");
  const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
  const _p$12 = "saved to disk";
  const _p$13 = "i";
  const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$20, "doesNotMatch", [_tmp$21, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$22, [_p$12, _p$13])]);
  if (_bind$19.$tag === 1) {
    const _ok = _bind$19;
    _ok._0;
  } else {
    return _bind$19;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS859(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _arg = _State_0._4;
        const v_record = _State_0._3;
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
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c.val, "state"), "taskFiles"), _M0FP36vectie14moondesk_2dweb6bridge4list([])]);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c.val, "state"), "created"), v_record]);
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
        const _arg$2 = _State_1._10;
        const _err_cont = _State_1._9;
        const _cont = _State_1._8;
        const v_files = _State_1._7;
        const v_prior = _State_1._6;
        const v_packet = _State_1._5;
        const v_record$2 = _State_1._4;
        const v_c$2 = _State_1._3;
        const v_file = _State_1._2;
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
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$2.val, "state"), "status");
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$2 = "Clear task-only files";
        const _p$3 = "";
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "match", [_tmp$4, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$2, _p$3])]);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$2.val, "state"), "csv"), v_prior]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$2.val, "state"), "taskFiles"), v_files]);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$2.val, "clearTaskFiles", []);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _arg$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _tmp$6 = v_c$2.val;
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_file.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_packet, "content")]);
        let _tmp$7;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$7 = _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "importTaskCheckpoint", [_tmp$7]);
        let _tmp$8;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$8 = _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$8, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$14 = _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS859(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS4298State__0(_cont_param$3, bindings$2, v_c$2, v_record$2, _arg$3));
            let _tmp$9;
            if (_bind$14.$tag === 1) {
              const _ok = _bind$14;
              _tmp$9 = _ok._0;
            } else {
              const _err$2 = _bind$14;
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
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$9 = _ok._0;
        } else {
          return _bind$13;
        }
        const _tmp$10 = _tmp$9;
        if (_tmp$10.$tag === 1) {
          const _Some = _tmp$10;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS4298State__0(_payload, bindings$2, v_c$2, v_record$2, _arg$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._7;
        const _cont$2 = _State_2._6;
        const v_record$3 = _State_2._5;
        const v_c$3 = _State_2._4;
        const v_copy = _State_2._3;
        const v_file$2 = _State_2._2;
        const bindings$3 = _State_2._1;
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$3.val, "exportTaskCheckpoint", []);
        let v_packet$2;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          v_packet$2 = _ok._0;
        } else {
          return _bind$14;
        }
        const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
        const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_packet$2, "content");
        const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$4 = "legacy-private-token|task-only-private-text|private.txt";
        const _p$5 = "";
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$11, "doesNotMatch", [_tmp$12, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$13, [_p$4, _p$5])]);
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _ok._0;
        } else {
          return _bind$15;
        }
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_copy, [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$3.val, "state"), "csv")]);
        let v_prior$2;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          v_prior$2 = _ok._0;
        } else {
          return _bind$16;
        }
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_copy, [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$3.val, "state"), "taskFiles")]);
        let v_files$2;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          v_files$2 = _ok._0;
        } else {
          return _bind$17;
        }
        const _arg$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
        const _tmp$14 = v_c$3.val;
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_file$2.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_packet$2, "content")]);
        let _tmp$15;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$15 = _ok._0;
        } else {
          return _bind$18;
        }
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$14, "importTaskCheckpoint", [_tmp$15]);
        let _tmp$16;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _tmp$16 = _ok._0;
        } else {
          return _bind$19;
        }
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$16, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$21 = _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS859(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS4298State__1(_cont_param$3, bindings$3, v_file$2, v_c$3, v_record$3, v_packet$2, v_prior$2, v_files$2, _cont$2, _err_cont$2, _arg$4));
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
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS4298State__1(_payload, bindings$3, v_file$2, v_c$3, v_record$3, v_packet$2, v_prior$2, v_files$2, _cont$2, _err_cont$2, _arg$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._7;
        const _cont$3 = _State_3._6;
        const v_record$4 = _State_3._5;
        const v_c$4 = _State_3._4;
        const v_copy$2 = _State_3._3;
        const v_file$3 = _State_3._2;
        const bindings$4 = _State_3._1;
        const _cont_param$3 = _State_3._0;
        v_c$4.val = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$3, "c");
        const _tmp$19 = v_c$4.val;
        const _tmp$20 = v_file$3.val;
        const _p$6 = "task-only-private-text";
        const _p$7 = "private.txt";
        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$20, [_p$6, _p$7]);
        let _tmp$21;
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _tmp$21 = _ok._0;
        } else {
          return _bind$21;
        }
        const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$19, "addTaskFile", [_tmp$21]);
        let _tmp$22;
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _tmp$22 = _ok._0;
        } else {
          return _bind$22;
        }
        const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$22, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$24 = _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS859(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS4298State__2(_cont_param$4, bindings$4, v_file$3, v_copy$2, v_c$4, v_record$4, _cont$3, _err_cont$3));
            let _tmp$23;
            if (_bind$24.$tag === 1) {
              const _ok = _bind$24;
              _tmp$23 = _ok._0;
            } else {
              const _err$2 = _bind$24;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$24 = _tmp$23;
            if (_tmp$24.$tag === 1) {
              const _Some = _tmp$24;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$23;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _tmp$23 = _ok._0;
        } else {
          return _bind$23;
        }
        const _tmp$24 = _tmp$23;
        if (_tmp$24.$tag === 1) {
          const _Some = _tmp$24;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS4298State__2(_payload, bindings$4, v_file$3, v_copy$2, v_c$4, v_record$4, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS860(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _arg = _State_0._5;
        const v_h = _State_0._4;
        const v_record = _State_0._3;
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
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c.val, "state"), "csv"), "creator"), "composition"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_record, "composition")]);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c.val, "state"), "records"), _M0FP36vectie14moondesk_2dweb6bridge4list([v_record])]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "writes"), _M0FP36vectie14moondesk_2dweb6bridge4list([])]);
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
        const _err_cont = _State_1._8;
        const _cont = _State_1._7;
        const v_packet = _State_1._6;
        const v_h$2 = _State_1._5;
        const v_record$2 = _State_1._4;
        const v_c$2 = _State_1._3;
        const v_file = _State_1._2;
        const bindings$2 = _State_1._1;
        const _arg$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _tmp$3 = v_c$2.val;
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_file.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_packet, "content")]);
        let _tmp$4;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$4 = _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "importTaskCheckpoint", [_tmp$4]);
        let _tmp$5;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$5 = _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$5, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$10 = _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS860(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS5008State__0(_cont_param$2, bindings$2, v_c$2, v_record$2, v_h$2, _arg$2));
            let _tmp$6;
            if (_bind$10.$tag === 1) {
              const _ok = _bind$10;
              _tmp$6 = _ok._0;
            } else {
              const _err$2 = _bind$10;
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
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$6 = _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$7 = _tmp$6;
        if (_tmp$7.$tag === 1) {
          const _Some = _tmp$7;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS5008State__0(_payload, bindings$2, v_c$2, v_record$2, v_h$2, _arg$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _$42$for_2 = _state$2;
        const _err_cont$2 = _$42$for_2._11;
        const _cont$2 = _$42$for_2._10;
        const _bind$10 = _$42$for_2._9;
        const _bind$11 = _$42$for_2._8;
        const v_before = _$42$for_2._7;
        const v_packet$2 = _$42$for_2._6;
        const v_h$3 = _$42$for_2._5;
        const v_record$3 = _$42$for_2._4;
        const v_c$3 = _$42$for_2._3;
        const v_file$2 = _$42$for_2._2;
        const bindings$3 = _$42$for_2._1;
        const _ = _$42$for_2._0;
        if (_ < _bind$11) {
          const item_8094 = _bind$10[_];
          const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_packet$2, "content")]);
          let v_data;
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            v_data = _ok._0;
          } else {
            return _bind$12;
          }
          const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(item_8094, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_data, "creator")]);
          if (_bind$13.$tag === 1) {
            const _ok = _bind$13;
            _ok._0;
          } else {
            return _bind$13;
          }
          const _arg$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
          const _tmp$8 = v_c$3.val;
          const _tmp$9 = v_file$2.val;
          const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_data]);
          let _tmp$10;
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            _tmp$10 = _ok._0;
          } else {
            return _bind$14;
          }
          const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$9, [_tmp$10]);
          let _tmp$11;
          if (_bind$15.$tag === 1) {
            const _ok = _bind$15;
            _tmp$11 = _ok._0;
          } else {
            return _bind$15;
          }
          const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$8, "importTaskCheckpoint", [_tmp$11]);
          let _tmp$12;
          if (_bind$16.$tag === 1) {
            const _ok = _bind$16;
            _tmp$12 = _ok._0;
          } else {
            return _bind$16;
          }
          const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$12, (_cont_param$2) => {
            let _err;
            _L$2: {
              const _bind$18 = _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS860(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS5008State__3(_cont_param$2, bindings$3, v_file$2, v_c$3, v_record$3, v_h$3, v_packet$2, v_before, _, _bind$11, _bind$10, _cont$2, _err_cont$2, _arg$3));
              let _tmp$13;
              if (_bind$18.$tag === 1) {
                const _ok = _bind$18;
                _tmp$13 = _ok._0;
              } else {
                const _err$2 = _bind$18;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$14 = _tmp$13;
              if (_tmp$14.$tag === 1) {
                const _Some = _tmp$14;
                const _payload = _Some._0;
                _cont$2(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$2(_err);
          }, _err_cont$2);
          let _tmp$13;
          if (_bind$17.$tag === 1) {
            const _ok = _bind$17;
            _tmp$13 = _ok._0;
          } else {
            return _bind$17;
          }
          const _tmp$14 = _tmp$13;
          if (_tmp$14.$tag === 1) {
            const _Some = _tmp$14;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS5008State__3(_payload, bindings$3, v_file$2, v_c$3, v_record$3, v_h$3, v_packet$2, v_before, _, _bind$11, _bind$10, _cont$2, _err_cont$2, _arg$3);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS5008State__1(undefined, bindings$3, v_file$2, v_c$3, v_record$3, v_h$3, v_packet$2, _cont$2, _err_cont$2);
          continue _L;
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _arg$3 = _State_3._13;
        const _err_cont$3 = _State_3._12;
        const _cont$3 = _State_3._11;
        const _bind$12 = _State_3._10;
        const _bind$13 = _State_3._9;
        const _$2 = _State_3._8;
        const v_before$2 = _State_3._7;
        const v_packet$3 = _State_3._6;
        const v_h$4 = _State_3._5;
        const v_record$4 = _State_3._4;
        const v_c$4 = _State_3._3;
        const v_file$3 = _State_3._2;
        const bindings$4 = _State_3._1;
        const _cont_param$2 = _State_3._0;
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$3, "equal", [_cont_param$2, false]);
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _ok._0;
        } else {
          return _bind$14;
        }
        const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
        const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$4.val, "state"), "status");
        const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$2 = "exact saved creator|invalid creator definition";
        const _p$3 = "";
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$8, "match", [_tmp$9, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$10, [_p$2, _p$3])]);
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _ok._0;
        } else {
          return _bind$15;
        }
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$4.val, "state"), "csv"), v_before$2]);
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _ok._0;
        } else {
          return _bind$16;
        }
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS5009_2afor__2(_$2 + 1 | 0, bindings$4, v_file$3, v_c$4, v_record$4, v_h$4, v_packet$3, v_before$2, _bind$13, _bind$12, _cont$3, _err_cont$3);
        continue _L;
      }
      default: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._7;
        const _cont$4 = _State_4._6;
        const v_record$5 = _State_4._5;
        const v_c$5 = _State_4._4;
        const v_copy = _State_4._3;
        const v_file$4 = _State_4._2;
        const bindings$5 = _State_4._1;
        const _cont_param$3 = _State_4._0;
        v_c$5.val = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$3, "c");
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$5.val, "exportTaskCheckpoint", []);
        let v_packet$4;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          v_packet$4 = _ok._0;
        } else {
          return _bind$17;
        }
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_copy, [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$5.val, "state"), "csv")]);
        let v_before$3;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          v_before$3 = _ok._0;
        } else {
          return _bind$18;
        }
        const _p$4 = (v_r) => {
          const _p$5 = "other";
          return _M0FP36vectie14moondesk_2dweb6bridge3put(v_r, "id", _p$5);
        };
        const _p$5 = (v_r) => {
          const prior = _M0FP36vectie14moondesk_2dweb6bridge3get(v_r, "revision");
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_r, "revision", _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(v_r, "revision"), 1));
          return prior;
        };
        const _p$6 = (v_r) => {
          const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_r, "book");
          const _p$7 = "2.0.0";
          return _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$11, "version", _p$7);
        };
        const _p$7 = (v_r) => {
          const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_r, "task_form");
          const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_r, "task_form"), "template");
          const _p$8 = " revised";
          return _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$11, "template", _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$12, _p$8));
        };
        const _p$8 = (v_r) => {
          const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_r, "composition"), "stages"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "source");
          const _p$9 = "Changed source";
          return _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$11, "purpose", _p$9);
        };
        const _p$9 = (v_r) => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_r, "composition"), "stages"), "reverse", []);
        const _p$10 = (v_r) => {
          const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_r, "composition"), "stages"), _M0FP36vectie14moondesk_2dweb6bridge4text(0));
          const _p$11 = "New handoff";
          return _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$11, "handoff", _p$11);
        };
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$4, _p$5, _p$6, _p$7, _p$8, _p$9, _p$10]));
        const _bind$20 = _bind$19.len;
        const _bind$21 = _bind$19.buf;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS5009_2afor__2(0, bindings$5, v_file$4, v_c$5, v_record$5, _cont_param$3, v_packet$4, v_before$3, _bind$20, _bind$21, _cont$4, _err_cont$4);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS861(_cont, _state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_h = _State_0._2;
        const bindings = _State_0._1;
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "writes"), _M0FP36vectie14moondesk_2dweb6bridge4list([])]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "dispatches"), _M0FP36vectie14moondesk_2dweb6bridge4list([])]);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$for_1 = _state$2;
        const _err_cont = _$42$for_1._9;
        const _bind$5 = _$42$for_1._8;
        const _bind$6 = _$42$for_1._7;
        const v_before = _$42$for_1._6;
        const v_packet = _$42$for_1._5;
        const v_h$2 = _$42$for_1._4;
        const v_c = _$42$for_1._3;
        const v_file = _$42$for_1._2;
        const bindings$2 = _$42$for_1._1;
        const _ = _$42$for_1._0;
        if (_ < _bind$6) {
          const item_9890 = _bind$5[_];
          const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_packet, "content")]);
          let v_data;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            v_data = _ok._0;
          } else {
            return _bind$7;
          }
          const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(item_9890, [v_data]);
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _ok._0;
          } else {
            return _bind$8;
          }
          const _arg = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
          const _tmp$3 = v_c.val;
          const _tmp$4 = v_file.val;
          const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_data]);
          let _tmp$5;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _tmp$5 = _ok._0;
          } else {
            return _bind$9;
          }
          const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$4, [_tmp$5]);
          let _tmp$6;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _tmp$6 = _ok._0;
          } else {
            return _bind$10;
          }
          const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "importTaskCheckpoint", [_tmp$6]);
          let _tmp$7;
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _tmp$7 = _ok._0;
          } else {
            return _bind$11;
          }
          const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$7, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$13 = _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS861(_cont, new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS5818State__2(_cont_param, bindings$2, v_file, v_c, v_h$2, v_packet, v_before, _, _bind$6, _bind$5, _err_cont, _arg));
              let _tmp$8;
              if (_bind$13.$tag === 1) {
                const _ok = _bind$13;
                _tmp$8 = _ok._0;
              } else {
                const _err$2 = _bind$13;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$9 = _tmp$8;
              if (_tmp$9.$tag === 1) {
                const _Some = _tmp$9;
                const _payload = _Some._0;
                _cont(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont(_err);
          }, _err_cont);
          let _tmp$8;
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _tmp$8 = _ok._0;
          } else {
            return _bind$12;
          }
          const _tmp$9 = _tmp$8;
          if (_tmp$9.$tag === 1) {
            const _Some = _tmp$9;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS5818State__2(_payload, bindings$2, v_file, v_c, v_h$2, v_packet, v_before, _, _bind$6, _bind$5, _err_cont, _arg);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS5818State__0(undefined, bindings$2, v_h$2);
          continue _L;
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _arg = _State_2._11;
        const _err_cont$2 = _State_2._10;
        const _bind$7 = _State_2._9;
        const _bind$8 = _State_2._8;
        const _$2 = _State_2._7;
        const v_before$2 = _State_2._6;
        const v_packet$2 = _State_2._5;
        const v_h$3 = _State_2._4;
        const v_c$2 = _State_2._3;
        const v_file$2 = _State_2._2;
        const bindings$3 = _State_2._1;
        const _cont_param = _State_2._0;
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg, "equal", [_cont_param, false]);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$2.val, "state"), "csv"), v_before$2]);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS5819_2afor__1(_$2 + 1 | 0, bindings$3, v_file$2, v_c$2, v_h$3, v_packet$2, v_before$2, _bind$8, _bind$7, _err_cont$2);
        continue _L;
      }
      default: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._5;
        const v_c$3 = _State_3._4;
        const v_copy = _State_3._3;
        const v_file$3 = _State_3._2;
        const bindings$4 = _State_3._1;
        const _cont_param$2 = _State_3._0;
        v_c$3.val = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$2, "c");
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$3.val, "exportTaskCheckpoint", []);
        let v_packet$3;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          v_packet$3 = _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_copy, [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$3.val, "state"), "csv")]);
        let v_before$3;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          v_before$3 = _ok._0;
        } else {
          return _bind$12;
        }
        const _p$2 = (v_d) => {
          const _p$3 = "other";
          return _M0FP36vectie14moondesk_2dweb6bridge3put(v_d, "contract", _p$3);
        };
        const _p$3 = (v_d) => _M0FP36vectie14moondesk_2dweb6bridge3put(v_d, "prepared", true);
        const _p$4 = (v_d) => {
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_d, "creator");
          const _p$5 = "grant";
          return _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "authority", _p$5);
        };
        const _p$5 = (v_d) => {
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_d, "csv");
          const _p$6 = "extra";
          return _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "filename", _p$6);
        };
        const _p$6 = (v_d) => {
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_d, "csv");
          const _p$7 = "bad";
          return _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "source", _p$7);
        };
        const _p$7 = (v_d) => _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_d, "mapping"), "unknown", 0);
        const _p$8 = (v_d) => {
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_d, "mapping");
          const _p$9 = "1";
          return _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "topic", _p$9);
        };
        const _p$9 = (v_d) => _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_d, "mapping"), "topic", 3);
        const _p$10 = (v_d) => _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge3get(v_d, "mapping"), "topic");
        const _p$11 = (v_d) => {
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_d, "corrections");
          const _p$12 = "99";
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge4text(_p$12);
          const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_d, "corrections");
          const _p$13 = "0";
          return _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, _tmp$4, _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$5, _M0FP36vectie14moondesk_2dweb6bridge4text(_p$13)));
        };
        const _p$12 = (v_d) => {
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_d, "corrections");
          const _p$13 = "00";
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge4text(_p$13);
          const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_d, "corrections");
          const _p$14 = "0";
          return _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, _tmp$4, _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$5, _M0FP36vectie14moondesk_2dweb6bridge4text(_p$14)));
        };
        const _p$13 = (v_d) => {
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_d, "corrections");
          const _p$14 = "2";
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge4text(_p$14);
          const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_d, "corrections");
          const _p$15 = "0";
          return _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, _tmp$4, _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$5, _M0FP36vectie14moondesk_2dweb6bridge4text(_p$15)));
        };
        const _p$14 = (v_d) => {
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_d, "corrections");
          const _p$15 = "0";
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$3, _M0FP36vectie14moondesk_2dweb6bridge4text(_p$15));
          const _p$16 = "bad";
          return _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$4, "unknown", _p$16);
        };
        const _p$15 = (v_d) => {
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_d, "corrections");
          const _p$16 = "0";
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$3, _M0FP36vectie14moondesk_2dweb6bridge4text(_p$16));
          const _p$17 = "";
          return _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$4, "topic", _p$17);
        };
        const _p$16 = (v_d) => {
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_d, "corrections");
          const _p$17 = "0";
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$3, _M0FP36vectie14moondesk_2dweb6bridge4text(_p$17));
          const _p$18 = "x";
          return _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$4, "topic", _M0FP36vectie14moondesk_2dweb6bridge4call(_p$18, "repeat", [4001]));
        };
        const _p$17 = (v_d) => {
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_d, "corrections");
          const _p$18 = "0";
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$3, _M0FP36vectie14moondesk_2dweb6bridge4text(_p$18));
          const _p$19 = "\u0000";
          return _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$4, "topic", _p$19);
        };
        const _p$18 = (v_d) => {
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_d, "corrections");
          const _p$19 = "0";
          return _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, _M0FP36vectie14moondesk_2dweb6bridge4text(_p$19), _M0FP36vectie14moondesk_2dweb6bridge4list([]));
        };
        const _p$19 = (v_d) => {
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_d, "corrections");
          const _p$20 = "0";
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge4text(_p$20);
          const _p$21 = "value";
          return _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, _tmp$4, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "topic", _1: _p$21 }], 1)));
        };
        const _p$20 = (v_d) => {
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
          const _p$21 = "{\"__proto__\":{\"topic\":\"evil\",\"audience\":\"reader\"}}";
          return _M0FP36vectie14moondesk_2dweb6bridge3put(v_d, "corrections", _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "parse", [_p$21]));
        };
        const v_mutations = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$2, _p$3, _p$4, _p$5, _p$6, _p$7, _p$8, _p$9, _p$10, _p$11, _p$12, _p$13, _p$14, _p$15, _p$16, _p$17, _p$18, _p$19, _p$20]);
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_mutations);
        const _bind$14 = _bind$13.len;
        const _bind$15 = _bind$13.buf;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS5819_2afor__1(0, bindings$4, v_file$3, v_c$3, _cont_param$2, v_packet$3, v_before$3, _bind$14, _bind$15, _err_cont$3);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS862(_cont, _state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$for_1 = _state$2;
        const _err_cont = _$42$for_1._6;
        const _bind$3 = _$42$for_1._5;
        const _bind$4 = _$42$for_1._4;
        const v_before = _$42$for_1._3;
        const v_c = _$42$for_1._2;
        const bindings = _$42$for_1._1;
        const _ = _$42$for_1._0;
        if (_ < _bind$4) {
          const item_10365 = _bind$3[_];
          const _arg = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
          const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c.val, "importTaskCheckpoint", [item_10365]);
          let _tmp$3;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$3 = _ok._0;
          } else {
            return _bind$5;
          }
          const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$3, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$7 = _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS862(_cont, new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS6358State__2(_cont_param, bindings, v_c, v_before, _, _bind$4, _bind$3, _err_cont, _arg));
              let _tmp$4;
              if (_bind$7.$tag === 1) {
                const _ok = _bind$7;
                _tmp$4 = _ok._0;
              } else {
                const _err$2 = _bind$7;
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
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS6358State__2(_payload, bindings, v_c, v_before, _, _bind$4, _bind$3, _err_cont, _arg);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS6358State__0(undefined);
          continue _L;
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _arg = _State_2._8;
        const _err_cont$2 = _State_2._7;
        const _bind$5 = _State_2._6;
        const _bind$6 = _State_2._5;
        const _$2 = _State_2._4;
        const v_before$2 = _State_2._3;
        const v_c$2 = _State_2._2;
        const bindings$2 = _State_2._1;
        const _cont_param = _State_2._0;
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg, "equal", [_cont_param, false]);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$2.val, "state"), "csv"), v_before$2]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$2.val, "state"), "csvLoading"), false]);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS6359_2afor__1(_$2 + 1 | 0, bindings$2, v_c$2, v_before$2, _bind$6, _bind$5, _err_cont$2);
        continue _L;
      }
      default: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._5;
        const v_c$3 = _State_3._4;
        const v_copy = _State_3._3;
        const v_file = _State_3._2;
        const bindings$3 = _State_3._1;
        const _cont_param$2 = _State_3._0;
        v_c$3.val = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$2, "c");
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_copy, [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$3.val, "state"), "csv")]);
        let v_before$3;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          v_before$3 = _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$3 = v_file.val;
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Uint8Array"), [_M0FP36vectie14moondesk_2dweb6bridge4list([192, 128])]);
        let _tmp$4;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$4 = _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [_tmp$4]);
        let _tmp$5;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$5 = _ok._0;
        } else {
          return _bind$12;
        }
        const _tmp$6 = _tmp$5;
        const _tmp$7 = v_file.val;
        const _p$2 = "{bad";
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$7, [_p$2]);
        let _tmp$8;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$8 = _ok._0;
        } else {
          return _bind$13;
        }
        const _tmp$9 = _tmp$8;
        const _tmp$10 = { _0: "size", _1: _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "taskBatchByteLimit"), 1) };
        const _p$3 = () => {
          const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$4 = "must not read";
          return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$11, [_p$4]));
        };
        const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$10, { _0: "arrayBuffer", _1: _p$3 }], 2));
        const _tmp$12 = { _0: "size", _1: 0 };
        const _p$4 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$2, _err_cont$4) => {
          const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Uint8Array"), [_M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "taskBatchByteLimit"), 1)]);
          let _tmp$13;
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            _tmp$13 = _ok._0;
          } else {
            return _bind$14;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$13, "buffer")));
        });
        const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$12, { _0: "arrayBuffer", _1: _p$4 }], 2));
        const _tmp$14 = { _0: "size", _1: 1 };
        const _p$5 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$2, _err_cont$4) => {
          const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$6 = "read failed";
          const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$15, [_p$6]);
          let _tmp$16;
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            _tmp$16 = _ok._0;
          } else {
            return _bind$14;
          }
          const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$16);
          let _tmp$17;
          if (_bind$15.$tag === 1) {
            const _ok = _bind$15;
            _tmp$17 = _ok._0;
          } else {
            return _bind$15;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$17));
        });
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$6, _tmp$9, _tmp$11, _tmp$13, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$14, { _0: "arrayBuffer", _1: _p$5 }], 2))]));
        const _bind$15 = _bind$14.len;
        const _bind$16 = _bind$14.buf;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS6359_2afor__1(0, bindings$3, v_c$3, v_before$3, _bind$15, _bind$16, _err_cont$3);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS863(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _arg = _State_0._4;
        const v_before = _State_0._3;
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
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c.val, "state"), "status");
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$2 = "changed";
        const _p$3 = "";
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "match", [_tmp$4, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$2, _p$3])]);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c.val, "state"), "csv"), v_before]);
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
        const _arg$2 = _State_1._10;
        const _err_cont = _State_1._9;
        const _cont = _State_1._8;
        const v_raw = _State_1._7;
        const v_before$2 = _State_1._6;
        const v_packet = _State_1._5;
        const v_h = _State_1._4;
        const v_c$2 = _State_1._3;
        const v_deferred = _State_1._2;
        const bindings$2 = _State_1._1;
        const _cont_param$2 = _State_1._0;
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$2, "equal", [_cont_param$2, false]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$2.val, "state"), "status");
        const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$4 = "changed";
        const _p$5 = "";
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "match", [_tmp$7, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$8, [_p$4, _p$5])]);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "storage"), "setItem", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "key"), v_raw]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_deferred, []);
        let v_slow;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          v_slow = _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$9 = v_c$2.val;
        const _tmp$10 = { _0: "size", _1: 1 };
        const _p$6 = () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_slow, "promise");
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$9, "importTaskCheckpoint", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$10, { _0: "arrayBuffer", _1: _p$6 }], 2))]);
        let v_pending;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          v_pending = _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "storage");
        const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "key");
        const _p$7 = " ";
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$11, "setItem", [_tmp$12, _M0FP36vectie14moondesk_2dweb6bridge3add(v_raw, _p$7)]);
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_M0FP36vectie14moondesk_2dweb6bridge6global("TextEncoder"), []);
        let _tmp$13;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$13 = _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$13, "encode", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_packet, "content")]);
        let _tmp$14;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$14 = _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_slow, "resolve", [_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$14, "buffer")]);
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _ok._0;
        } else {
          return _bind$14;
        }
        const _arg$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(v_pending, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$16 = _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS863(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS6918State__0(_cont_param$3, bindings$2, v_c$2, v_before$2, _arg$3));
            let _tmp$15;
            if (_bind$16.$tag === 1) {
              const _ok = _bind$16;
              _tmp$15 = _ok._0;
            } else {
              const _err$2 = _bind$16;
              _err = _err$2._0;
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
          _err_cont(_err);
        }, _err_cont);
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
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS6918State__0(_payload, bindings$2, v_c$2, v_before$2, _arg$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._7;
        const _cont$2 = _State_2._6;
        const v_c$3 = _State_2._5;
        const v_deferred$2 = _State_2._4;
        const v_copy = _State_2._3;
        const v_file = _State_2._2;
        const bindings$3 = _State_2._1;
        const _cont_param$3 = _State_2._0;
        v_c$3.val = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$3, "c");
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$3.val, "exportTaskCheckpoint", []);
        let v_packet$2;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          v_packet$2 = _ok._0;
        } else {
          return _bind$16;
        }
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_copy, [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$3.val, "state"), "csv")]);
        let v_before$3;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          v_before$3 = _ok._0;
        } else {
          return _bind$17;
        }
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$3, "storage"), "getItem", [_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$3, "key")]);
        let v_raw$2;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          v_raw$2 = _ok._0;
        } else {
          return _bind$18;
        }
        const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$3, "storage");
        const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$3, "key");
        const _p$8 = " ";
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$17, "setItem", [_tmp$18, _M0FP36vectie14moondesk_2dweb6bridge3add(v_raw$2, _p$8)]);
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _ok._0;
        } else {
          return _bind$19;
        }
        const _arg$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
        const _tmp$19 = v_c$3.val;
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_file.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_packet$2, "content")]);
        let _tmp$20;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _tmp$20 = _ok._0;
        } else {
          return _bind$20;
        }
        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$19, "importTaskCheckpoint", [_tmp$20]);
        let _tmp$21;
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _tmp$21 = _ok._0;
        } else {
          return _bind$21;
        }
        const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$21, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$23 = _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS863(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS6918State__1(_cont_param$4, bindings$3, v_deferred$2, v_c$3, _cont_param$3, v_packet$2, v_before$3, v_raw$2, _cont$2, _err_cont$2, _arg$4));
            let _tmp$22;
            if (_bind$23.$tag === 1) {
              const _ok = _bind$23;
              _tmp$22 = _ok._0;
            } else {
              const _err$2 = _bind$23;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$23 = _tmp$22;
            if (_tmp$23.$tag === 1) {
              const _Some = _tmp$23;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$22;
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _tmp$22 = _ok._0;
        } else {
          return _bind$22;
        }
        const _tmp$23 = _tmp$22;
        if (_tmp$23.$tag === 1) {
          const _Some = _tmp$23;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS6918State__1(_payload, bindings$3, v_deferred$2, v_c$3, _cont_param$3, v_packet$2, v_before$3, v_raw$2, _cont$2, _err_cont$2, _arg$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS864(_state) {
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
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c.val, "state"), "csv"), "name");
        const _p$2 = "original.csv";
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "equal", [_tmp$4, _p$2]);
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
        const _arg$2 = _State_1._7;
        const _err_cont = _State_1._6;
        const _cont = _State_1._5;
        const v_csv_pending = _State_1._4;
        const v_slow_csv = _State_1._3;
        const v_c$2 = _State_1._2;
        const bindings$2 = _State_1._1;
        const _cont_param$2 = _State_1._0;
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$2, "equal", [_cont_param$2, true]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_M0FP36vectie14moondesk_2dweb6bridge6global("TextEncoder"), []);
        let _tmp$5;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$5 = _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$6 = _tmp$5;
        const _p$3 = "A\nlate";
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "encode", [_p$3]);
        let _tmp$7;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$7 = _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_slow_csv, "resolve", [_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$7, "buffer")]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _arg$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(v_csv_pending, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$10 = _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS864(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS7468State__0(_cont_param$3, bindings$2, v_c$2, _arg$3));
            let _tmp$8;
            if (_bind$10.$tag === 1) {
              const _ok = _bind$10;
              _tmp$8 = _ok._0;
            } else {
              const _err$2 = _bind$10;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$9 = _tmp$8;
            if (_tmp$9.$tag === 1) {
              const _Some = _tmp$9;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$8;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$8 = _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$9 = _tmp$8;
        if (_tmp$9.$tag === 1) {
          const _Some = _tmp$9;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS7468State__0(_payload, bindings$2, v_c$2, _arg$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _arg$4 = _State_2._10;
        const _err_cont$2 = _State_2._9;
        const _cont$2 = _State_2._8;
        const v_before = _State_2._7;
        const v_packet = _State_2._6;
        const v_status = _State_2._5;
        const v_c$3 = _State_2._4;
        const v_deferred = _State_2._3;
        const v_file = _State_2._2;
        const bindings$3 = _State_2._1;
        const _cont_param$3 = _State_2._0;
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$4, "equal", [_cont_param$3, false]);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$3.val, "state"), "csv"), v_before]);
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$3.val, "state"), "status"), v_status.val]);
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_deferred, []);
        let v_slow_csv$2;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          v_slow_csv$2 = _ok._0;
        } else {
          return _bind$13;
        }
        const _tmp$10 = v_c$3.val;
        const _tmp$11 = { _0: "size", _1: 1 };
        const _p$4 = () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_slow_csv$2, "promise");
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$10, "importTaskCsv", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$11, { _0: "arrayBuffer", _1: _p$4 }], 2))]);
        let v_csv_pending$2;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          v_csv_pending$2 = _ok._0;
        } else {
          return _bind$14;
        }
        const _arg$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
        const _tmp$12 = v_c$3.val;
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_file.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_packet, "content")]);
        let _tmp$13;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$13 = _ok._0;
        } else {
          return _bind$15;
        }
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$12, "importTaskCheckpoint", [_tmp$13]);
        let _tmp$14;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$14 = _ok._0;
        } else {
          return _bind$16;
        }
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$14, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$18 = _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS864(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS7468State__1(_cont_param$4, bindings$3, v_c$3, v_slow_csv$2, v_csv_pending$2, _cont$2, _err_cont$2, _arg$5));
            let _tmp$15;
            if (_bind$18.$tag === 1) {
              const _ok = _bind$18;
              _tmp$15 = _ok._0;
            } else {
              const _err$2 = _bind$18;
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
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _tmp$15 = _ok._0;
        } else {
          return _bind$17;
        }
        const _tmp$16 = _tmp$15;
        if (_tmp$16.$tag === 1) {
          const _Some = _tmp$16;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS7468State__1(_payload, bindings$3, v_c$3, v_slow_csv$2, v_csv_pending$2, _cont$2, _err_cont$2, _arg$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _arg$6 = _State_3._12;
        const _err_cont$3 = _State_3._11;
        const _cont$3 = _State_3._10;
        const v_pending = _State_3._9;
        const v_slow = _State_3._8;
        const v_packet$2 = _State_3._7;
        const v_status$2 = _State_3._6;
        const v_c$4 = _State_3._5;
        const v_deferred$2 = _State_3._4;
        const v_copy = _State_3._3;
        const v_file$2 = _State_3._2;
        const bindings$4 = _State_3._1;
        const _cont_param$4 = _State_3._0;
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$6, "equal", [_cont_param$4, true]);
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _ok._0;
        } else {
          return _bind$18;
        }
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_copy, [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$4.val, "state"), "csv")]);
        let v_before$2;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          v_before$2 = _ok._0;
        } else {
          return _bind$19;
        }
        v_status$2.val = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$4.val, "state"), "status");
        const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
        const _p$5 = "old failure";
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$17, [_p$5]);
        let _tmp$18;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _tmp$18 = _ok._0;
        } else {
          return _bind$20;
        }
        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_slow, "reject", [_tmp$18]);
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _ok._0;
        } else {
          return _bind$21;
        }
        const _arg$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
        const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(v_pending, (_cont_param$5) => {
          let _err;
          _L$2: {
            const _bind$23 = _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS864(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS7468State__2(_cont_param$5, bindings$4, v_file$2, v_deferred$2, v_c$4, v_status$2, v_packet$2, v_before$2, _cont$3, _err_cont$3, _arg$7));
            let _tmp$19;
            if (_bind$23.$tag === 1) {
              const _ok = _bind$23;
              _tmp$19 = _ok._0;
            } else {
              const _err$2 = _bind$23;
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
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _tmp$19 = _ok._0;
        } else {
          return _bind$22;
        }
        const _tmp$20 = _tmp$19;
        if (_tmp$20.$tag === 1) {
          const _Some = _tmp$20;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS7468State__2(_payload, bindings$4, v_file$2, v_deferred$2, v_c$4, v_status$2, v_packet$2, v_before$2, _cont$3, _err_cont$3, _arg$7);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._8;
        const _cont$4 = _State_4._7;
        const v_status$3 = _State_4._6;
        const v_c$5 = _State_4._5;
        const v_deferred$3 = _State_4._4;
        const v_copy$2 = _State_4._3;
        const v_file$3 = _State_4._2;
        const bindings$5 = _State_4._1;
        const _cont_param$5 = _State_4._0;
        v_c$5.val = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$5, "c");
        const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$5.val, "exportTaskCheckpoint", []);
        let v_packet$3;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          v_packet$3 = _ok._0;
        } else {
          return _bind$23;
        }
        const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_deferred$3, []);
        let v_slow$2;
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          v_slow$2 = _ok._0;
        } else {
          return _bind$24;
        }
        const _tmp$21 = v_c$5.val;
        const _tmp$22 = { _0: "size", _1: 1 };
        const _p$6 = () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_slow$2, "promise");
        const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$21, "importTaskCheckpoint", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$22, { _0: "arrayBuffer", _1: _p$6 }], 2))]);
        let v_pending$2;
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          v_pending$2 = _ok._0;
        } else {
          return _bind$25;
        }
        const _arg$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$5, "assert");
        const _tmp$23 = v_c$5.val;
        const _tmp$24 = v_file$3.val;
        const _p$7 = "A,B\nNew,Data";
        const _p$8 = "new.csv";
        const _bind$26 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$24, [_p$7, _p$8]);
        let _tmp$25;
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _tmp$25 = _ok._0;
        } else {
          return _bind$26;
        }
        const _bind$27 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$23, "importTaskCsv", [_tmp$25]);
        let _tmp$26;
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          _tmp$26 = _ok._0;
        } else {
          return _bind$27;
        }
        const _bind$28 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$26, (_cont_param$6) => {
          let _err;
          _L$2: {
            const _bind$29 = _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS864(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS7468State__3(_cont_param$6, bindings$5, v_file$3, v_copy$2, v_deferred$3, v_c$5, v_status$3, v_packet$3, v_slow$2, v_pending$2, _cont$4, _err_cont$4, _arg$8));
            let _tmp$27;
            if (_bind$29.$tag === 1) {
              const _ok = _bind$29;
              _tmp$27 = _ok._0;
            } else {
              const _err$2 = _bind$29;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$28 = _tmp$27;
            if (_tmp$28.$tag === 1) {
              const _Some = _tmp$28;
              const _payload = _Some._0;
              _cont$4(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$27;
        if (_bind$28.$tag === 1) {
          const _ok = _bind$28;
          _tmp$27 = _ok._0;
        } else {
          return _bind$28;
        }
        const _tmp$28 = _tmp$27;
        if (_tmp$28.$tag === 1) {
          const _Some = _tmp$28;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS7468State__3(_payload, bindings$5, v_file$3, v_copy$2, v_deferred$3, v_c$5, v_status$3, v_packet$3, v_slow$2, v_pending$2, _cont$4, _err_cont$4, _arg$8);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS865(_cont, _state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$for_1 = _state$2;
        const _err_cont = _$42$for_1._8;
        const _bind$3 = _$42$for_1._7;
        const _bind$4 = _$42$for_1._6;
        const v_deferred = _$42$for_1._5;
        const v_copy = _$42$for_1._4;
        const v_batch = _$42$for_1._3;
        const v_creator = _$42$for_1._2;
        const bindings = _$42$for_1._1;
        const _ = _$42$for_1._0;
        if (_ < _bind$4) {
          const item_12603 = _bind$3[_];
          const v_c = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
          const v_status = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
          const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_batch.val, []);
          let _tmp$3;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$3 = _ok._0;
          } else {
            return _bind$5;
          }
          const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$3, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$7 = _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS865(_cont, new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS8408State__3(_cont_param, bindings, v_creator, v_batch, v_copy, v_deferred, item_12603, v_c, v_status, _, _bind$4, _bind$3, _cont, _err_cont));
              let _tmp$4;
              if (_bind$7.$tag === 1) {
                const _ok = _bind$7;
                _tmp$4 = _ok._0;
              } else {
                const _err$2 = _bind$7;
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
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS8408State__3(_payload, bindings, v_creator, v_batch, v_copy, v_deferred, item_12603, v_c, v_status, _, _bind$4, _bind$3, _cont, _err_cont);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS8408State__0(undefined);
          continue _L;
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _arg = _State_2._13;
        const _err_cont$2 = _State_2._12;
        const _bind$5 = _State_2._11;
        const _bind$6 = _State_2._10;
        const _$2 = _State_2._9;
        const v_before = _State_2._8;
        const v_status = _State_2._7;
        const v_c = _State_2._6;
        const v_deferred$2 = _State_2._5;
        const v_copy$2 = _State_2._4;
        const v_batch$2 = _State_2._3;
        const v_creator$2 = _State_2._2;
        const bindings$2 = _State_2._1;
        const _cont_param = _State_2._0;
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg, "equal", [_cont_param, false]);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c.val, "state"), "csv"), v_before]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c.val, "state"), "status"), v_status.val]);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c.val, "state"), "csvLoading"), false]);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS8409_2afor__1(_$2 + 1 | 0, bindings$2, v_creator$2, v_batch$2, v_copy$2, v_deferred$2, _bind$6, _bind$5, _err_cont$2);
        continue _L;
      }
      default: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._13;
        const _cont$2 = _State_3._12;
        const _bind$11 = _State_3._11;
        const _bind$12 = _State_3._10;
        const _$3 = _State_3._9;
        const v_status$2 = _State_3._8;
        const v_c$2 = _State_3._7;
        const v_action = _State_3._6;
        const v_deferred$3 = _State_3._5;
        const v_copy$3 = _State_3._4;
        const v_batch$3 = _State_3._3;
        const v_creator$3 = _State_3._2;
        const bindings$3 = _State_3._1;
        const _cont_param$2 = _State_3._0;
        v_c$2.val = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$2, "c");
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$2.val, "exportTaskCheckpoint", []);
        let v_packet;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          v_packet = _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_deferred$3, []);
        let v_slow;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          v_slow = _ok._0;
        } else {
          return _bind$14;
        }
        const _tmp$3 = v_c$2.val;
        const _tmp$4 = { _0: "size", _1: 1 };
        const _p$2 = () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_slow, "promise");
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "importTaskCheckpoint", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, { _0: "arrayBuffer", _1: _p$2 }], 2))]);
        let v_pending;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          v_pending = _ok._0;
        } else {
          return _bind$15;
        }
        const _p$3 = "reopen";
        const _p$4 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_action, _p$3);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$4)) {
          const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$2.val, "reopen", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_creator$3.val, "id")]);
          if (_bind$16.$tag === 1) {
            const _ok = _bind$16;
            _ok._0;
          } else {
            return _bind$16;
          }
        } else {
          const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$2.val, _M0FP36vectie14moondesk_2dweb6bridge4text(v_action), []);
          if (_bind$16.$tag === 1) {
            const _ok = _bind$16;
            _ok._0;
          } else {
            return _bind$16;
          }
        }
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_copy$3, [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$2.val, "state"), "csv")]);
        let v_before$2;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          v_before$2 = _ok._0;
        } else {
          return _bind$16;
        }
        v_status$2.val = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$2.val, "state"), "status");
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_M0FP36vectie14moondesk_2dweb6bridge6global("TextEncoder"), []);
        let _tmp$5;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _tmp$5 = _ok._0;
        } else {
          return _bind$17;
        }
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "encode", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_packet, "content")]);
        let _tmp$6;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$6 = _ok._0;
        } else {
          return _bind$18;
        }
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_slow, "resolve", [_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$6, "buffer")]);
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _ok._0;
        } else {
          return _bind$19;
        }
        const _arg$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(v_pending, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$21 = _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS865(_cont, new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS8408State__2(_cont_param$3, bindings$3, v_creator$3, v_batch$3, v_copy$3, v_deferred$3, v_c$2, v_status$2, v_before$2, _$3, _bind$12, _bind$11, _err_cont$3, _arg$2));
            let _tmp$7;
            if (_bind$21.$tag === 1) {
              const _ok = _bind$21;
              _tmp$7 = _ok._0;
            } else {
              const _err$2 = _bind$21;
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
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$7;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _tmp$7 = _ok._0;
        } else {
          return _bind$20;
        }
        const _tmp$8 = _tmp$7;
        if (_tmp$8.$tag === 1) {
          const _Some = _tmp$8;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS8408State__2(_payload, bindings$3, v_creator$3, v_batch$3, v_copy$3, v_deferred$3, v_c$2, v_status$2, v_before$2, _$3, _bind$12, _bind$11, _err_cont$3, _arg$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS866(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _arg = _State_0._4;
        const v_before = _State_0._3;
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
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c.val, "state"), "status");
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$2 = "Task-only files changed";
        const _p$3 = "";
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "match", [_tmp$4, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$2, _p$3])]);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c.val, "state"), "csv"), "rows"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_before, "rows")]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c.val, "state"), "csv"), "corrections"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_before, "corrections")]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c.val, "state"), "taskFiles"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "content");
        const _p$4 = "selected while restoring";
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "equal", [_tmp$7, _p$4]);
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
        const _err_cont = _State_1._8;
        const _cont = _State_1._7;
        const v_pending = _State_1._6;
        const v_slow = _State_1._5;
        const v_before$2 = _State_1._4;
        const v_packet = _State_1._3;
        const v_c$2 = _State_1._2;
        const bindings$2 = _State_1._1;
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_M0FP36vectie14moondesk_2dweb6bridge6global("TextEncoder"), []);
        let _tmp$8;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$8 = _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$8, "encode", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_packet, "content")]);
        let _tmp$9;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$9 = _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_slow, "resolve", [_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$9, "buffer")]);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _arg$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(v_pending, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$12 = _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS866(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS9018State__0(_cont_param$2, bindings$2, v_c$2, v_before$2, _arg$2));
            let _tmp$10;
            if (_bind$12.$tag === 1) {
              const _ok = _bind$12;
              _tmp$10 = _ok._0;
            } else {
              const _err$2 = _bind$12;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$11 = _tmp$10;
            if (_tmp$11.$tag === 1) {
              const _Some = _tmp$11;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$10;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$10 = _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$11 = _tmp$10;
        if (_tmp$11.$tag === 1) {
          const _Some = _tmp$11;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS9018State__0(_payload, bindings$2, v_c$2, v_before$2, _arg$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._7;
        const _cont$2 = _State_2._6;
        const v_c$3 = _State_2._5;
        const v_deferred = _State_2._4;
        const v_copy = _State_2._3;
        const v_file = _State_2._2;
        const bindings$3 = _State_2._1;
        const _cont_param$2 = _State_2._0;
        v_c$3.val = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$2, "c");
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$3.val, "exportTaskCheckpoint", []);
        let v_packet$2;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          v_packet$2 = _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_copy, [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c$3.val, "state"), "csv")]);
        let v_before$3;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          v_before$3 = _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_deferred, []);
        let v_slow$2;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          v_slow$2 = _ok._0;
        } else {
          return _bind$14;
        }
        const _tmp$12 = v_c$3.val;
        const _tmp$13 = { _0: "size", _1: 1 };
        const _p$5 = () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_slow$2, "promise");
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$12, "importTaskCheckpoint", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$13, { _0: "arrayBuffer", _1: _p$5 }], 2))]);
        let v_pending$2;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          v_pending$2 = _ok._0;
        } else {
          return _bind$15;
        }
        const _tmp$14 = v_c$3.val;
        const _tmp$15 = v_file.val;
        const _p$6 = "selected while restoring";
        const _p$7 = "new.txt";
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$15, [_p$6, _p$7]);
        let _tmp$16;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$16 = _ok._0;
        } else {
          return _bind$16;
        }
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$14, "addTaskFile", [_tmp$16]);
        let _tmp$17;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _tmp$17 = _ok._0;
        } else {
          return _bind$17;
        }
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$17, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$19 = _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS866(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS9018State__1(_cont_param$3, bindings$3, v_c$3, v_packet$2, v_before$3, v_slow$2, v_pending$2, _cont$2, _err_cont$2));
            let _tmp$18;
            if (_bind$19.$tag === 1) {
              const _ok = _bind$19;
              _tmp$18 = _ok._0;
            } else {
              const _err$2 = _bind$19;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$19 = _tmp$18;
            if (_tmp$19.$tag === 1) {
              const _Some = _tmp$19;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$18;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$18 = _ok._0;
        } else {
          return _bind$18;
        }
        const _tmp$19 = _tmp$18;
        if (_tmp$19.$tag === 1) {
          const _Some = _tmp$19;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS9018State__1(_payload, bindings$3, v_c$3, v_packet$2, v_before$3, v_slow$2, v_pending$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS867(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _arg = _State_0._4;
        const v_ready = _State_0._3;
        const v_good = _State_0._2;
        const bindings = _State_0._1;
        const _cont_param = _State_0._0;
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg, "equal", [_cont_param, false]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_good, "dispatches"), "length"), 1]);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _p$2 = "specialist-prepared";
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_good, "dispatches"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), _M0FP36vectie14moondesk_2dweb6bridge4text(3))]);
        let _tmp$4;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$4 = _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "stringify", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "request_id", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$4, "request_id") }], 1))]);
        let _tmp$5;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$5 = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ready, "receive", [_p$2, _tmp$5]);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_ready, "state"), "status");
        const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$3 = "Click Send";
        const _p$4 = "";
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "match", [_tmp$7, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$8, [_p$3, _p$4])]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_ready, "state"), "open"), false]);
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
        const _arg$2 = _State_1._8;
        const _err_cont = _State_1._7;
        const _cont = _State_1._6;
        const v_ready$2 = _State_1._5;
        const v_good$2 = _State_1._4;
        const v_packet = _State_1._3;
        const v_file = _State_1._2;
        const bindings$2 = _State_1._1;
        const _cont_param$2 = _State_1._0;
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$2, "equal", [_cont_param$2, false]);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ready$2, "exportTaskCheckpoint", []);
        let _tmp$10;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$10 = _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$9, "equal", [_tmp$10, false]);
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        const _arg$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_file.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_packet, "content")]);
        let _tmp$11;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$11 = _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ready$2, "importTaskCheckpoint", [_tmp$11]);
        let _tmp$12;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$12 = _ok._0;
        } else {
          return _bind$14;
        }
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$12, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$16 = _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS867(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS9538State__0(_cont_param$3, bindings$2, v_good$2, v_ready$2, _arg$3));
            let _tmp$13;
            if (_bind$16.$tag === 1) {
              const _ok = _bind$16;
              _tmp$13 = _ok._0;
            } else {
              const _err$2 = _bind$16;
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
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$13 = _ok._0;
        } else {
          return _bind$15;
        }
        const _tmp$14 = _tmp$13;
        if (_tmp$14.$tag === 1) {
          const _Some = _tmp$14;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS9538State__0(_payload, bindings$2, v_good$2, v_ready$2, _arg$3);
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
        const v_ready$3 = _State_2._5;
        const v_good$3 = _State_2._4;
        const v_packet$2 = _State_2._3;
        const v_file$2 = _State_2._2;
        const bindings$3 = _State_2._1;
        const _cont_param$3 = _State_2._0;
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$4, "equal", [_cont_param$3, true]);
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _ok._0;
        } else {
          return _bind$16;
        }
        const _arg$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ready$3, "prepareTaskCsvRow", []);
        let _tmp$15;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _tmp$15 = _ok._0;
        } else {
          return _bind$17;
        }
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$15, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$19 = _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS867(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS9538State__1(_cont_param$4, bindings$3, v_file$2, v_packet$2, v_good$3, v_ready$3, _cont$2, _err_cont$2, _arg$5));
            let _tmp$16;
            if (_bind$19.$tag === 1) {
              const _ok = _bind$19;
              _tmp$16 = _ok._0;
            } else {
              const _err$2 = _bind$19;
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
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$16 = _ok._0;
        } else {
          return _bind$18;
        }
        const _tmp$17 = _tmp$16;
        if (_tmp$17.$tag === 1) {
          const _Some = _tmp$17;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS9538State__1(_payload, bindings$3, v_file$2, v_packet$2, v_good$3, v_ready$3, _cont$2, _err_cont$2, _arg$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._7;
        const _cont$3 = _State_3._6;
        const v_ready$4 = _State_3._5;
        const v_good$4 = _State_3._4;
        const v_packet$3 = _State_3._3;
        const v_file$3 = _State_3._2;
        const bindings$4 = _State_3._1;
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ready$4, "inspectTaskCsv", []);
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _ok._0;
        } else {
          return _bind$19;
        }
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ready$4, "selectTaskCsvRow", [0]);
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _ok._0;
        } else {
          return _bind$20;
        }
        const _arg$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "assert");
        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_ready$4, "prepareTaskCsvRow", []);
        let _tmp$18;
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _tmp$18 = _ok._0;
        } else {
          return _bind$21;
        }
        const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$18, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$23 = _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS867(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS9538State__2(_cont_param$4, bindings$4, v_file$3, v_packet$3, v_good$4, v_ready$4, _cont$3, _err_cont$3, _arg$6));
            let _tmp$19;
            if (_bind$23.$tag === 1) {
              const _ok = _bind$23;
              _tmp$19 = _ok._0;
            } else {
              const _err$2 = _bind$23;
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
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _tmp$19 = _ok._0;
        } else {
          return _bind$22;
        }
        const _tmp$20 = _tmp$19;
        if (_tmp$20.$tag === 1) {
          const _Some = _tmp$20;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS9538State__2(_payload, bindings$4, v_file$3, v_packet$3, v_good$4, v_ready$4, _cont$3, _err_cont$3, _arg$6);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._6;
        const _cont$4 = _State_4._5;
        const v_good$5 = _State_4._4;
        const v_packet$4 = _State_4._3;
        const v_file$4 = _State_4._2;
        const bindings$5 = _State_4._1;
        const _cont_param$4 = _State_4._0;
        const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_file$4.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_packet$4, "content")]);
        let _tmp$21;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _tmp$21 = _ok._0;
        } else {
          return _bind$23;
        }
        const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param$4, "importTaskCheckpoint", [_tmp$21]);
        let _tmp$22;
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _tmp$22 = _ok._0;
        } else {
          return _bind$24;
        }
        const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$22, (_cont_param$5) => {
          let _err;
          _L$2: {
            const _bind$26 = _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS867(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS9538State__3(_cont_param$5, bindings$5, v_file$4, v_packet$4, v_good$5, _cont_param$4, _cont$4, _err_cont$4));
            let _tmp$23;
            if (_bind$26.$tag === 1) {
              const _ok = _bind$26;
              _tmp$23 = _ok._0;
            } else {
              const _err$2 = _bind$26;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$24 = _tmp$23;
            if (_tmp$24.$tag === 1) {
              const _Some = _tmp$24;
              const _payload = _Some._0;
              _cont$4(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$23;
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _tmp$23 = _ok._0;
        } else {
          return _bind$25;
        }
        const _tmp$24 = _tmp$23;
        if (_tmp$24.$tag === 1) {
          const _Some = _tmp$24;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS9538State__3(_payload, bindings$5, v_file$4, v_packet$4, v_good$5, _cont_param$4, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 5: {
        const _State_5 = _state$2;
        const _arg$7 = _State_5._10;
        const _err_cont$5 = _State_5._9;
        const _cont$5 = _State_5._8;
        const v_fresh = _State_5._7;
        const v_packet$5 = _State_5._6;
        const v_c = _State_5._5;
        const v_open = _State_5._4;
        const v_setup = _State_5._3;
        const v_file$5 = _State_5._2;
        const bindings$6 = _State_5._1;
        const _cont_param$5 = _State_5._0;
        const _bind$26 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$7, "equal", [_cont_param$5, false]);
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _ok._0;
        } else {
          return _bind$26;
        }
        const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$6, "assert");
        const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_c.val, "state"), "status");
        const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$5 = "version changed";
        const _p$6 = "";
        const _bind$27 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$25, "match", [_tmp$26, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$27, [_p$5, _p$6])]);
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          _ok._0;
        } else {
          return _bind$27;
        }
        const _bind$28 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$6, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_fresh, "dispatches"), _M0FP36vectie14moondesk_2dweb6bridge4list([])]);
        if (_bind$28.$tag === 1) {
          const _ok = _bind$28;
          _ok._0;
        } else {
          return _bind$28;
        }
        const _bind$29 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_setup.val, []);
        let v_good$6;
        if (_bind$29.$tag === 1) {
          const _ok = _bind$29;
          v_good$6 = _ok._0;
        } else {
          return _bind$29;
        }
        const _bind$30 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_open.val, [v_good$6]);
        let _tmp$28;
        if (_bind$30.$tag === 1) {
          const _ok = _bind$30;
          _tmp$28 = _ok._0;
        } else {
          return _bind$30;
        }
        const _bind$31 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$28, (_cont_param$6) => {
          let _err;
          _L$2: {
            const _bind$32 = _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS867(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS9538State__4(_cont_param$6, bindings$6, v_file$5, v_packet$5, v_good$6, _cont$5, _err_cont$5));
            let _tmp$29;
            if (_bind$32.$tag === 1) {
              const _ok = _bind$32;
              _tmp$29 = _ok._0;
            } else {
              const _err$2 = _bind$32;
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
        if (_bind$31.$tag === 1) {
          const _ok = _bind$31;
          _tmp$29 = _ok._0;
        } else {
          return _bind$31;
        }
        const _tmp$30 = _tmp$29;
        if (_tmp$30.$tag === 1) {
          const _Some = _tmp$30;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS9538State__4(_payload, bindings$6, v_file$5, v_packet$5, v_good$6, _cont$5, _err_cont$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 6: {
        const _State_6 = _state$2;
        const _arg$8 = _State_6._10;
        const _err_cont$6 = _State_6._9;
        const _cont$6 = _State_6._8;
        const v_fresh$2 = _State_6._7;
        const v_packet$6 = _State_6._6;
        const v_c$2 = _State_6._5;
        const v_open$2 = _State_6._4;
        const v_setup$2 = _State_6._3;
        const v_file$6 = _State_6._2;
        const bindings$7 = _State_6._1;
        const _cont_param$6 = _State_6._0;
        const _bind$32 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_arg$8, "equal", [_cont_param$6, true]);
        if (_bind$32.$tag === 1) {
          const _ok = _bind$32;
          _ok._0;
        } else {
          return _bind$32;
        }
        const _bind$33 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$2.val, "inspectTaskCsv", []);
        if (_bind$33.$tag === 1) {
          const _ok = _bind$33;
          _ok._0;
        } else {
          return _bind$33;
        }
        const _bind$34 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$2.val, "selectTaskCsvRow", [0]);
        if (_bind$34.$tag === 1) {
          const _ok = _bind$34;
          _ok._0;
        } else {
          return _bind$34;
        }
        const _arg$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$7, "assert");
        const _bind$35 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_c$2.val, "prepareTaskCsvRow", []);
        let _tmp$31;
        if (_bind$35.$tag === 1) {
          const _ok = _bind$35;
          _tmp$31 = _ok._0;
        } else {
          return _bind$35;
        }
        const _bind$36 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$31, (_cont_param$7) => {
          let _err;
          _L$2: {
            const _bind$37 = _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS867(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS9538State__5(_cont_param$7, bindings$7, v_file$6, v_setup$2, v_open$2, v_c$2, v_packet$6, v_fresh$2, _cont$6, _err_cont$6, _arg$9));
            let _tmp$32;
            if (_bind$37.$tag === 1) {
              const _ok = _bind$37;
              _tmp$32 = _ok._0;
            } else {
              const _err$2 = _bind$37;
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
        if (_bind$36.$tag === 1) {
          const _ok = _bind$36;
          _tmp$32 = _ok._0;
        } else {
          return _bind$36;
        }
        const _tmp$33 = _tmp$32;
        if (_tmp$33.$tag === 1) {
          const _Some = _tmp$33;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS9538State__5(_payload, bindings$7, v_file$6, v_setup$2, v_open$2, v_c$2, v_packet$6, v_fresh$2, _cont$6, _err_cont$6, _arg$9);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 7: {
        const _State_7 = _state$2;
        const _err_cont$7 = _State_7._9;
        const _cont$7 = _State_7._8;
        const v_fresh$3 = _State_7._7;
        const v_packet$7 = _State_7._6;
        const v_c$3 = _State_7._5;
        const v_open$3 = _State_7._4;
        const v_setup$3 = _State_7._3;
        const v_file$7 = _State_7._2;
        const bindings$8 = _State_7._1;
        const _cont_param$7 = _State_7._0;
        v_c$3.val = _cont_param$7;
        const _arg$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$8, "assert");
        const _tmp$34 = v_c$3.val;
        const _bind$37 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_file$7.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_packet$7, "content")]);
        let _tmp$35;
        if (_bind$37.$tag === 1) {
          const _ok = _bind$37;
          _tmp$35 = _ok._0;
        } else {
          return _bind$37;
        }
        const _bind$38 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$34, "importTaskCheckpoint", [_tmp$35]);
        let _tmp$36;
        if (_bind$38.$tag === 1) {
          const _ok = _bind$38;
          _tmp$36 = _ok._0;
        } else {
          return _bind$38;
        }
        const _bind$39 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$36, (_cont_param$8) => {
          let _err;
          _L$2: {
            const _bind$40 = _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS867(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS9538State__6(_cont_param$8, bindings$8, v_file$7, v_setup$3, v_open$3, v_c$3, v_packet$7, v_fresh$3, _cont$7, _err_cont$7, _arg$10));
            let _tmp$37;
            if (_bind$40.$tag === 1) {
              const _ok = _bind$40;
              _tmp$37 = _ok._0;
            } else {
              const _err$2 = _bind$40;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$38 = _tmp$37;
            if (_tmp$38.$tag === 1) {
              const _Some = _tmp$38;
              const _payload = _Some._0;
              _cont$7(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$7(_err);
        }, _err_cont$7);
        let _tmp$37;
        if (_bind$39.$tag === 1) {
          const _ok = _bind$39;
          _tmp$37 = _ok._0;
        } else {
          return _bind$39;
        }
        const _tmp$38 = _tmp$37;
        if (_tmp$38.$tag === 1) {
          const _Some = _tmp$38;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS9538State__6(_payload, bindings$8, v_file$7, v_setup$3, v_open$3, v_c$3, v_packet$7, v_fresh$3, _cont$7, _err_cont$7, _arg$10);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_8 = _state$2;
        const _err_cont$8 = _State_8._9;
        const _cont$8 = _State_8._8;
        const v_c$4 = _State_8._7;
        const v_open$4 = _State_8._6;
        const v_setup$4 = _State_8._5;
        const v_file$8 = _State_8._4;
        const v_agent = _State_8._3;
        const v_creator = _State_8._2;
        const bindings$9 = _State_8._1;
        const _cont_param$8 = _State_8._0;
        const _bind$40 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$8, "c"), "exportTaskCheckpoint", []);
        let v_packet$8;
        if (_bind$40.$tag === 1) {
          const _ok = _bind$40;
          v_packet$8 = _ok._0;
        } else {
          return _bind$40;
        }
        const _tmp$39 = v_setup$4.val;
        const _tmp$40 = _M0FP36vectie14moondesk_2dweb6bridge4list([v_creator.val]);
        const _p$7 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$9, _err_cont$9) => {
          const _tmp$41 = { _0: "ok", _1: true };
          const _p$8 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$10, _err_cont$10) => {
            const _p$9 = "moonsuite.agent-catalog.v1";
            const _tmp$42 = { _0: "contract_id", _1: _p$9 };
            const _tmp$43 = { _0: "ok", _1: true };
            const object_14295 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
            _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_14295, v_agent.val]);
            const _p$10 = "2.0.0";
            _M0FP36vectie14moondesk_2dweb6bridge3put(object_14295, "version", _p$10);
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$42, _tmp$43, { _0: "agents", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([object_14295]) }], 3))));
          });
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$41, { _0: "json", _1: _p$8 }], 2))));
        });
        const _bind$41 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$39, [_tmp$40, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "fetch", _1: _p$7 }], 1))]);
        let v_fresh$4;
        if (_bind$41.$tag === 1) {
          const _ok = _bind$41;
          v_fresh$4 = _ok._0;
        } else {
          return _bind$41;
        }
        const _bind$42 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_open$4.val, [v_fresh$4]);
        let _tmp$41;
        if (_bind$42.$tag === 1) {
          const _ok = _bind$42;
          _tmp$41 = _ok._0;
        } else {
          return _bind$42;
        }
        const _bind$43 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$41, (_cont_param$9) => {
          let _err;
          _L$2: {
            const _bind$44 = _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS867(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS9538State__7(_cont_param$9, bindings$9, v_file$8, v_setup$4, v_open$4, v_c$4, v_packet$8, v_fresh$4, _cont$8, _err_cont$8));
            let _tmp$42;
            if (_bind$44.$tag === 1) {
              const _ok = _bind$44;
              _tmp$42 = _ok._0;
            } else {
              const _err$2 = _bind$44;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$43 = _tmp$42;
            if (_tmp$43.$tag === 1) {
              const _Some = _tmp$43;
              const _payload = _Some._0;
              _cont$8(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$8(_err);
        }, _err_cont$8);
        let _tmp$42;
        if (_bind$43.$tag === 1) {
          const _ok = _bind$43;
          _tmp$42 = _ok._0;
        } else {
          return _bind$43;
        }
        const _tmp$43 = _tmp$42;
        if (_tmp$43.$tag === 1) {
          const _Some = _tmp$43;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS9538State__7(_payload, bindings$9, v_file$8, v_setup$4, v_open$4, v_c$4, v_packet$8, v_fresh$4, _cont$8, _err_cont$8);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS868(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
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
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "inspectTaskCsv", []);
      let _tmp$4;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$4 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "equal", [_tmp$4, true]);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "state"), "csv"), "inspected"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "errors"), "length"), 0]);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "state"), "csv"), "inspected"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "originalValues"), "topic");
      const _p$2 = "";
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "equal", [_tmp$6, _p$2]);
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _ok._0;
      } else {
        return _bind$7;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._4;
      const _cont = _State_1._3;
      const v_file = _State_1._2;
      const bindings = _State_1._1;
      const _cont_param = _State_1._0;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "c"), "exportTaskCheckpoint", []);
      let v_packet;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        v_packet = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "c"), "clearTaskCsv", []);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _arg = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "c");
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_file.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_packet, "content")]);
      let _tmp$4;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$4 = _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "importTaskCheckpoint", [_tmp$4]);
      let _tmp$5;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$5 = _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$5, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$8 = _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS11258State__0(_cont_param$2, bindings, _cont_param, _arg));
          let _tmp$6;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _tmp$6 = _ok._0;
          } else {
            const _err$2 = _bind$8;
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
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS11258State__0(_payload, bindings, _cont_param, _arg);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initialize(bindings) {
  const v_creator = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_agent = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_file = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_setup = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_open = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_batch = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _p$2 = (arg_0, arg_1) => {
    const v_records = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_0, () => _M0FP36vectie14moondesk_2dweb6bridge4list([v_creator.val]));
    const v_options = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
    const v_storage = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "specialistStorageKeyFor");
    const _p$3 = "batch-library";
    const v_key = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$3]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("Map");
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
    const _p$4 = "moondesk.specialist-library.v1";
    const v_values = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$3, [_M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge4list([v_key, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "stringify", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "contract", _1: _p$4 }, { _0: "records", _1: v_records }], 2))])])])]);
    const v_writes = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const v_dispatches = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const v_requests = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    v_storage.val = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_options, "storage"), () => {
      const _p$5 = (v_key$2) => _M0FP36vectie14moondesk_2dweb6bridge8or__else(_M0FP36vectie14moondesk_2dweb6bridge4call(v_values, "get", [v_key$2]), () => _M0FP36vectie14moondesk_2dweb6bridge11null__value);
      const _tmp$5 = { _0: "getItem", _1: _p$5 };
      const _p$6 = (v_key$2, v_value) => {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_writes, "push", [v_key$2]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_values, "set", [v_key$2, v_value]);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, { _0: "setItem", _1: _p$6 }], 2));
    });
    const v_serial = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "createSpecialistController");
    const object_1833 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _p$5 = "batch-library";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_1833, "scope", _p$5);
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_1833, "storage", v_storage.val);
    const _p$6 = () => {
      const _p$7 = "batch-";
      v_serial.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_serial.val, 1);
      return _M0FP36vectie14moondesk_2dweb6bridge3add(_p$7, v_serial.val);
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_1833, "id", _p$6);
    const _p$7 = (v_url) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_requests, "push", [v_url]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$6 = { _0: "ok", _1: true };
      const _p$8 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
        const _p$9 = "moonsuite.agent-catalog.v1";
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "contract_id", _1: _p$9 }, { _0: "ok", _1: true }, { _0: "agents", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([v_agent.val]) }], 3))));
      });
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$6, { _0: "json", _1: _p$8 }], 2))));
    });
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_1833, "fetch", _p$7);
    const _p$8 = (v_args) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_dispatches, "push", [v_args]);
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_1833, "dispatch", _M0FP36vectie14moondesk_2dweb6bridge8variadic(_p$8));
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_1833, v_options]);
    const v_c = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$5, [object_1833]);
    return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "c", _1: v_c }, { _0: "storage", _1: v_storage.val }, { _0: "key", _1: v_key }, { _0: "writes", _1: v_writes }, { _0: "dispatches", _1: v_dispatches }, { _0: "requests", _1: v_requests }], 6));
  };
  v_setup.val = _p$2;
  const _p$3 = (v_h, arg_1) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_id = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_creator.val, "id"));
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "c"), "open", []);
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
        const _bind$5 = _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS854(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS1988State__0(_cont_param, v_h, v_id));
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
      return _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS854(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS1988State__0(_payload, v_h, v_id));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_open.val = _p$3;
  const _p$4 = (arg_0, arg_1) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge9defaultedHRPC15error5Error(arg_0, () => _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_setup.val, []));
    let v_h;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_h = _ok._0;
    } else {
      return _bind$3;
    }
    const v_source = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => {
      const _p$5 = "﻿Reader,Subject,Unused\r\nFounder,,private original column\r\nAnalyst,\"001.00, quoted\",=1+2\r\nwrong-width";
      return _p$5;
    });
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_open.val, [v_h]);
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
        const _bind$6 = _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS855(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS2148State__1(_cont_param, bindings, v_file, v_h, v_source, _cont, _err_cont));
        let _tmp$3;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$3 = _ok._0;
        } else {
          const _err$2 = _bind$6;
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
      return _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS855(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS2148State__1(_payload, bindings, v_file, v_h, v_source, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_batch.val = _p$4;
  const _p$5 = (v_value) => _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("structuredClone"), [v_value]);
  const v_copy = _p$5;
  const _p$6 = "moondesk.specialist-preset.v1";
  const _tmp$2 = { _0: "contract", _1: _p$6 };
  const _p$7 = "analyst";
  const _tmp$3 = { _0: "id", _1: _p$7 };
  const _tmp$4 = { _0: "revision", _1: 4 };
  const _p$8 = "Analyst";
  const _tmp$5 = { _0: "name", _1: _p$8 };
  const _p$9 = "Compare evidence";
  const _tmp$6 = { _0: "purpose", _1: _p$9 };
  const _p$10 = "Compare Q3";
  const _tmp$7 = { _0: "example", _1: _p$10 };
  const _p$11 = "book-a";
  const _tmp$8 = { _0: "workspace_id", _1: _p$11 };
  const _p$12 = "source-book";
  const _tmp$9 = { _0: "book_id", _1: _p$12 };
  const _p$13 = "Source Book";
  const _tmp$10 = { _0: "name", _1: _p$13 };
  const _p$14 = "1.0.0";
  const _tmp$11 = { _0: "book", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, _tmp$9, _tmp$10, { _0: "version", _1: _p$14 }], 4)) };
  const _p$15 = "Evidence";
  const _tmp$12 = { _0: "capabilities", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_p$15]) };
  const _p$16 = "raw/report.md";
  const _tmp$13 = { _0: "knowledge_paths", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_p$16]) };
  const _p$17 = "moondesk.specialist-task-form.v1";
  const _tmp$14 = { _0: "contract", _1: _p$17 };
  const _p$18 = "Compare {{topic}} for {{audience}}.";
  v_creator.val = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$11, _tmp$12, _tmp$13, { _0: "task_form", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$14, { _0: "template", _1: _p$18 }], 2)) }], 10));
  const object_779 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
  _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_779, _M0FP36vectie14moondesk_2dweb6bridge3get(v_creator.val, "book")]);
  const _p$19 = "moonsuite.agent-passport.v1";
  _M0FP36vectie14moondesk_2dweb6bridge3put(object_779, "contract_id", _p$19);
  const _p$20 = "moonbook";
  _M0FP36vectie14moondesk_2dweb6bridge3put(object_779, "source_kind", _p$20);
  const _p$21 = "ready";
  _M0FP36vectie14moondesk_2dweb6bridge3put(object_779, "status", _p$21);
  const _p$22 = "Evidence";
  _M0FP36vectie14moondesk_2dweb6bridge3put(object_779, "capabilities", _M0FP36vectie14moondesk_2dweb6bridge4list([_p$22]));
  v_agent.val = object_779;
  const _p$23 = (v_content, arg_1) => {
    const v_name = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => {
      const _p$24 = "tasks.creator-tasks.json";
      return _p$24;
    });
    let v_bytes;
    const _p$24 = _M0FP36vectie14moondesk_2dweb6bridge4kind(v_content);
    const _p$25 = "string";
    const _p$26 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_p$24, _p$25);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$26)) {
      v_bytes = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("TextEncoder"), []), "encode", [v_content]);
    } else {
      v_bytes = v_content;
    }
    const _tmp$15 = { _0: "name", _1: v_name };
    const _tmp$16 = { _0: "size", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_bytes, "byteLength") };
    const _p$27 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_bytes, "buffer"), "slice", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_bytes, "byteOffset"), _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(v_bytes, "byteOffset"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_bytes, "byteLength"))]);
      let _tmp$17;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$17 = _ok._0;
      } else {
        return _bind$3;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$17));
    });
    return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$15, _tmp$16, { _0: "arrayBuffer", _1: _p$27 }], 3));
  };
  v_file.val = _p$23;
  const _p$24 = () => {
    const v_resolve = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_reject = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge6global("Promise");
    const _p$25 = (v_yes, v_no) => {
      v_resolve.val = v_yes;
      v_resolve.val;
      v_reject.val = v_no;
      v_reject.val;
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const v_promise = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$15, [_p$25]);
    return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "promise", _1: v_promise }, { _0: "resolve", _1: v_resolve.val }, { _0: "reject", _1: v_reject.val }], 3));
  };
  const v_deferred = _p$24;
  const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$25 = "checkpoint survives a fresh controller and restores exact cells, mapped corrections and a freshly reviewed one-row brief";
  const _p$26 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_c = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_batch.val, []);
    let _tmp$16;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$16 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$16, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS856(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS2538State__4(_cont_param, bindings, v_creator, v_file, v_setup, v_open, v_copy, v_c, _cont, _err_cont));
        let _tmp$17;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$17 = _ok._0;
        } else {
          const _err$2 = _bind$5;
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
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$17 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$18 = _tmp$17;
    if (_tmp$18.$tag === 1) {
      const _Some = _tmp$18;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS856(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS2538State__4(_payload, bindings, v_creator, v_file, v_setup, v_open, v_copy, v_c, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$15, [_p$25, _p$26]);
  const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$27 = "partial column mapping and original invalid values can be checkpointed without inventing readiness";
  const _p$28 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_setup.val, []);
    let v_h;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_h = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_open.val, [v_h]);
    let _tmp$17;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$17 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$17, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS857(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS3498State__3(_cont_param, bindings, v_file, v_h, _cont, _err_cont));
        let _tmp$18;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$18 = _ok._0;
        } else {
          const _err$2 = _bind$6;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$19 = _tmp$18;
        if (_tmp$19.$tag === 1) {
          const _Some = _tmp$19;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$18;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$18 = _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$19 = _tmp$18;
    if (_tmp$19.$tag === 1) {
      const _Some = _tmp$19;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS857(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS3498State__3(_payload, bindings, v_file, v_h, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$16, [_p$27, _p$28]);
  const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$29 = "save blocks pending edits and download failures without discarding corrections or claiming a disk write";
  const _p$30 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_c = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_batch.val, []);
    let _tmp$18;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$18 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$18, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS858(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS4128State__0(_cont_param, bindings, v_copy, v_c));
        let _tmp$19;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$19 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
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
      _err_cont(_err);
    }, _err_cont);
    let _tmp$19;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$19 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$20 = _tmp$19;
    if (_tmp$20.$tag === 1) {
      const _Some = _tmp$20;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS858(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS4128State__0(_payload, bindings, v_copy, v_c));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$17, [_p$29, _p$30]);
  const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$31 = "task-only files and unrelated legacy state never leave through checkpoint export and cannot silently enter restore";
  const _p$32 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_c = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const object_6778 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_copy, [v_creator.val]);
    let _tmp$20;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$20 = _ok._0;
    } else {
      return _bind$3;
    }
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$19, "assign", [object_6778, _tmp$20]);
    const _p$33 = "legacy-private-token";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_6778, "ignored_legacy", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "token", _1: _p$33 }], 1)));
    const _tmp$21 = v_batch.val;
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_setup.val, [_M0FP36vectie14moondesk_2dweb6bridge4list([object_6778])]);
    let _tmp$22;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$22 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$21, [_tmp$22]);
    let _tmp$23;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$23 = _ok._0;
    } else {
      return _bind$5;
    }
    const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$23, (_cont_param) => {
      let _err;
      _L: {
        const _bind$7 = _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS859(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS4298State__3(_cont_param, bindings, v_file, v_copy, v_c, object_6778, _cont, _err_cont));
        let _tmp$24;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$24 = _ok._0;
        } else {
          const _err$2 = _bind$7;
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
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _tmp$24 = _ok._0;
    } else {
      return _bind$6;
    }
    const _tmp$25 = _tmp$24;
    if (_tmp$25.$tag === 1) {
      const _Some = _tmp$25;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS859(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS4298State__3(_payload, bindings, v_file, v_copy, v_c, object_6778, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$18, [_p$31, _p$32]);
  const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$33 = "every creator identity, template and composition snapshot must match instead of being adopted from a checkpoint";
  const _p$34 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_c = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _p$35 = (v_id) => {
      const object_7726 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_7726, _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_copy, [v_creator.val])]);
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_7726, "id", v_id);
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_7726, "name", v_id);
      return object_7726;
    };
    const v_stage = _p$35;
    const object_7779 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_copy, [v_creator.val]);
    let _tmp$21;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$21 = _ok._0;
    } else {
      return _bind$3;
    }
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$20, "assign", [object_7779, _tmp$21]);
    const _p$36 = "moondesk.specialist-composition.v1";
    const _tmp$22 = { _0: "contract", _1: _p$36 };
    const _p$37 = "one";
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_stage, [_p$37]);
    let _tmp$23;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$23 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$24 = { _0: "source", _1: _tmp$23 };
    const _p$38 = "Cite evidence";
    const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$24, { _0: "handoff", _1: _p$38 }], 2));
    const _p$39 = "two";
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_stage, [_p$39]);
    let _tmp$26;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$26 = _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$27 = { _0: "source", _1: _tmp$26 };
    const _p$40 = "Review claims";
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_7779, "composition", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$22, { _0: "stages", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$25, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$27, { _0: "handoff", _1: _p$40 }], 2))]) }], 2)));
    const _tmp$28 = v_batch.val;
    const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_setup.val, [_M0FP36vectie14moondesk_2dweb6bridge4list([object_7779])]);
    let _tmp$29;
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _tmp$29 = _ok._0;
    } else {
      return _bind$6;
    }
    const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$28, [_tmp$29]);
    let _tmp$30;
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      _tmp$30 = _ok._0;
    } else {
      return _bind$7;
    }
    const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$30, (_cont_param) => {
      let _err;
      _L: {
        const _bind$9 = _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS860(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS5008State__4(_cont_param, bindings, v_file, v_copy, v_c, object_7779, _cont, _err_cont));
        let _tmp$31;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$31 = _ok._0;
        } else {
          const _err$2 = _bind$9;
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
    let _tmp$31;
    if (_bind$8.$tag === 1) {
      const _ok = _bind$8;
      _tmp$31 = _ok._0;
    } else {
      return _bind$8;
    }
    const _tmp$32 = _tmp$31;
    if (_tmp$32.$tag === 1) {
      const _Some = _tmp$32;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS860(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS5008State__4(_payload, bindings, v_file, v_copy, v_c, object_7779, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$19, [_p$33, _p$34]);
  const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$35 = "unknown fields, authority hints, malformed mappings and out-of-range or invalid corrections are rejected atomically";
  const _p$36 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_c = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_batch.val, []);
    let _tmp$21;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$21 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$21, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS861(_cont, new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS5818State__3(_cont_param, bindings, v_file, v_copy, v_c, _err_cont));
        let _tmp$22;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$22 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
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
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$22 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$23 = _tmp$22;
    if (_tmp$23.$tag === 1) {
      const _Some = _tmp$23;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS861(_cont, new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS5818State__3(_payload, bindings, v_file, v_copy, v_c, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$20, [_p$35, _p$36]);
  const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$37 = "strict UTF-8, real read size, JSON and file failures retain existing work and report the error";
  const _p$38 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_c = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_batch.val, []);
    let _tmp$22;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$22 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$22, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS862(_cont, new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS6358State__3(_cont_param, bindings, v_file, v_copy, v_c, _err_cont));
        let _tmp$23;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$23 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$24 = _tmp$23;
        if (_tmp$24.$tag === 1) {
          const _Some = _tmp$24;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$23;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$23 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$24 = _tmp$23;
    if (_tmp$24.$tag === 1) {
      const _Some = _tmp$24;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS862(_cont, new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS6358State__3(_payload, bindings, v_file, v_copy, v_c, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$21, [_p$37, _p$38]);
  const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$39 = "cross-window creator changes before or during read block restoration without overwriting the working batch";
  const _p$40 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_c = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_batch.val, []);
    let _tmp$23;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$23 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$23, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS863(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS6918State__2(_cont_param, bindings, v_file, v_copy, v_deferred, v_c, _cont, _err_cont));
        let _tmp$24;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$24 = _ok._0;
        } else {
          const _err$2 = _bind$5;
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
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$24 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$25 = _tmp$24;
    if (_tmp$25.$tag === 1) {
      const _Some = _tmp$25;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS863(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS6918State__2(_payload, bindings, v_file, v_copy, v_deferred, v_c, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$22, [_p$39, _p$40]);
  const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$41 = "latest checkpoint or CSV read wins and stale failures cannot replace new data or status";
  const _p$42 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_c = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_status = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_batch.val, []);
    let _tmp$24;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$24 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$24, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS864(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS7468State__4(_cont_param, bindings, v_file, v_copy, v_deferred, v_c, v_status, _cont, _err_cont));
        let _tmp$25;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$25 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$26 = _tmp$25;
        if (_tmp$26.$tag === 1) {
          const _Some = _tmp$26;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$25;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$25 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$26 = _tmp$25;
    if (_tmp$26.$tag === 1) {
      const _Some = _tmp$26;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS864(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS7468State__4(_payload, bindings, v_file, v_copy, v_deferred, v_c, v_status, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$23, [_p$41, _p$42]);
  const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$43 = "Close, Clear, creator revision and switching cancel pending restores";
  const _p$44 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _p$45 = "close";
    const _p$46 = "clearTaskCsv";
    const _p$47 = "revise";
    const _p$48 = "reopen";
    const _p$49 = "newDraft";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$45, _p$46, _p$47, _p$48, _p$49]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    return _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS865(_cont, new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS8409_2afor__1(0, bindings, v_creator, v_batch, v_copy, v_deferred, _bind$4, _bind$5, _err_cont));
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$24, [_p$43, _p$44]);
  const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$45 = "task-file reads appearing during restore keep both existing batch and newly selected file";
  const _p$46 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_c = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_batch.val, []);
    let _tmp$26;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$26 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$26, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS866(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS9018State__2(_cont_param, bindings, v_file, v_copy, v_deferred, v_c, _cont, _err_cont));
        let _tmp$27;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$27 = _ok._0;
        } else {
          const _err$2 = _bind$5;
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
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$27 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$28 = _tmp$27;
    if (_tmp$28.$tag === 1) {
      const _Some = _tmp$28;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS866(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS9018State__2(_payload, bindings, v_file, v_copy, v_deferred, v_c, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$25, [_p$45, _p$46]);
  const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$47 = "resumed tasks retain Book/version gates and single-flight preparation without reporting run completion";
  const _p$48 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_c = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_batch.val, []);
    let _tmp$27;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$27 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$27, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS867(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS9538State__8(_cont_param, bindings, v_creator, v_agent, v_file, v_setup, v_open, v_c, _cont, _err_cont));
        let _tmp$28;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$28 = _ok._0;
        } else {
          const _err$2 = _bind$5;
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
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$28 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$29 = _tmp$28;
    if (_tmp$29.$tag === 1) {
      const _Some = _tmp$29;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS867(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS9538State__8(_payload, bindings, v_creator, v_agent, v_file, v_setup, v_open, v_c, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$26, [_p$47, _p$48]);
  const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$49 = "portable sample exercises real CSV mapping, correction, checkpoint and reinspection";
  const _p$50 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "readFileSync");
    const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge6global("URL");
    const _p$51 = "../../docs/samples/creator-task-checkpoint/tasks.csv";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$29, [_p$51, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "meta"), "url")]);
    let _tmp$30;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$30 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$31 = _tmp$30;
    const _p$52 = "utf8";
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$28, [_tmp$31, _p$52]);
    let v_sample;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      v_sample = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$32 = v_batch.val;
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_setup.val, []);
    let _tmp$33;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$33 = _ok._0;
    } else {
      return _bind$5;
    }
    const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$32, [_tmp$33, v_sample]);
    let _tmp$34;
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _tmp$34 = _ok._0;
    } else {
      return _bind$6;
    }
    const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$34, (_cont_param) => {
      let _err;
      _L: {
        const _bind$8 = _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS11258State__1(_cont_param, bindings, v_file, _cont, _err_cont));
        let _tmp$35;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$35 = _ok._0;
        } else {
          const _err$2 = _bind$8;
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
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      _tmp$35 = _ok._0;
    } else {
      return _bind$7;
    }
    const _tmp$36 = _tmp$35;
    if (_tmp$36.$tag === 1) {
      const _Some = _tmp$36;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs76_24vectie_2fmoondesk_2dweb_2fspecialist__task__batch__test__mjs_2einitializeL5StateS11258State__1(_payload, bindings, v_file, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$27, [_p$49, _p$50]);
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moondesk_2dweb34specialist__task__batch__test__mjs10initialize({meta: import.meta, "test": deskImport0["default"], "assert": deskImport1["default"], "readFileSync": deskImport2["readFileSync"], "createSpecialistController": deskImport3["createSpecialistController"], "specialistStorageKeyFor": deskImport3["specialistStorageKeyFor"], "taskBatchByteLimit": deskImport4["taskBatchByteLimit"], "taskBatchContract": deskImport4["taskBatchContract"]});
