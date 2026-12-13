// Generated from ui/desk-web/secondary_surfaces_test_mjs/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "./test-realms.mjs"
import * as deskImport1 from "node:assert/strict"
import * as deskImport2 from "node:fs"
import * as deskImport3 from "node:test"
import * as deskImport4 from "jsdom"
import * as deskImport5 from "./mooncode-calendar-runtime.js"
import * as deskImport6 from "./ui-icons.js"
import * as deskImport7 from "./mooncode-knowledge-runtime.js"
import * as deskImport8 from "./mooncode-setup-runtime.js"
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
function _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS2548State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS2548State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS2548State__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS2548State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS3058State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS3058State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS3058State__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS3058State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS3618State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS3618State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS3618State__1(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS3618State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS3618State__2(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS3618State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS4348State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS4348State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS4348State__1(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS4348State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS4348State__2(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS4348State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS6608State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS6608State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS6608State__1(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS6608State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS6608State__2(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS6608State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS7248State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS7248State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS7248State__1(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS7248State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS2508State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS2508State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS3018State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS3018State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS3578State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS3578State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS4308State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS4308State__0.prototype.$tag = 0;
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS5128State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS5128State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS5088State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS5088State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS5498State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS5498State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS5458State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS5458State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS5868State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS5868State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS5828State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS5828State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS6228State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS6228State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS6188State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS6188State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS6568State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS6568State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS7208State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS7208State__0.prototype.$tag = 0;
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
var _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS419 = 1;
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
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0IPC16string6StringPB4Show10to__string(self) {
  return self;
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
      return _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS419;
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
function _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS425(_state) {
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
      const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS425(new _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(_cont_param));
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
    return _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS425(new _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(_payload));
  }
}
function _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS439(_state) {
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
          const _bind$8 = _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS439(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(_cont_param, coro));
          if (_bind$8 === -1) {
            return;
          } else {
            return;
          }
        }, (_cont_param) => {
          const _bind$8 = _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS439(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(_cont_param, coro));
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
          _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS439(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(_payload, coro));
        }
        break _L;
      }
      _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS439(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(_err, coro));
    }
  };
  coro.state = new _M0DTP411moonbitlang5async8internal9coroutine5State7Suspend(run);
  _M0MPC15deque5Deque10push__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later, coro);
  _M0MPC13set3Set6insertGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.all_coros, coro);
  return coro;
}
function _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS479GuE(_state) {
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
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS479GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_cont_param));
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
      return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS479GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_err));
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
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS479GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(_cont_param, _defer));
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
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS479GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(_cont_param, _defer));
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
          return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS479GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(_payload, _defer));
        }
      }
      return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS479GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(_err, _defer));
    }
  }
}
function _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS521GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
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
        const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS521GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param));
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
        const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS521GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176(_cont_param));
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
      return _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS521GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload));
    } else {
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
    }
  }
  return _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS521GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176(_err));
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
function _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS544GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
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
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS544GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param, waiter, _defer));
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
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS544GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95(_cont_param, _controller, _defer));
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
        return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS544GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload, waiter, _defer));
      }
    }
    return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS544GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95(_err, _controller, _defer));
  } else {
    let _err;
    _L: {
      const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelGuE((_cont$2, _err_cont$2) => _M0FP411moonbitlang5async8internal9coroutine7suspend(_cont$2, _err_cont$2), (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS544GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param, waiter, _defer));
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
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS544GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_cont_param, _defer));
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
        return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS544GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload, waiter, _defer));
      }
    }
    return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS544GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_err, _defer));
  }
}
function _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS610GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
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
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS610GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3(_cont_param, resolve, reject, _defer));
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
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS610GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153(_cont_param, reject, _defer));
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
          return _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS610GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3(_payload, resolve, reject, _defer));
        }
      }
      return _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS610GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153(_err, reject, _defer));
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
function _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS796(_state) {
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
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS796(new _M0DTP36vectie14moondesk_2dweb6bridge42_24vectie_2fmoondesk_2dweb_2fbridge_2ewaitL5StateS2008State__0(_cont_param));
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
    return _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS796(new _M0DTP36vectie14moondesk_2dweb6bridge42_24vectie_2fmoondesk_2dweb_2fbridge_2ewaitL5StateS2008State__0(_payload));
  } else {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  }
}
function _M0FP36vectie14moondesk_2dweb6bridge6reject(error) {
  return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Promise"), "reject", [error]);
}
function _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS815(_state) {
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
          const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS815(new _M0DTP36vectie14moondesk_2dweb6bridge45_24vectie_2fmoondesk_2dweb_2fbridge_2epromiseL5StateS21412_2atry_2f151(_cont_param));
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
    return _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS815(new _M0DTP36vectie14moondesk_2dweb6bridge45_24vectie_2fmoondesk_2dweb_2fbridge_2epromiseL5StateS21412_2atry_2f151(_err));
  }, _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None__);
  return _p$2;
}
function _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(callback, args) {
  return _M0FP36vectie14moondesk_2dweb6bridge7checked(() => _M0FP36vectie14moondesk_2dweb6bridge6invoke(callback, args));
}
function _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS839(_state) {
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
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS839(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS2298State__0(_cont_param));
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
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS839(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS22912_2atry_2f186(_cont_param));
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
      return _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS839(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS2298State__0(_payload));
    }
  }
  return _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS839(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS22912_2atry_2f186(_err));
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
function _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS874(_state) {
  const _State_0 = _state;
  const v_h = _State_0._1;
  const _cont_param = _State_0._0;
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "dom"), "window"), "close", []);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  if (_cont_param.$tag === 1) {
  } else {
    const _Err = _cont_param;
    const _cause = _Err._0;
    _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_cause);
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS875(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_root = _State_0._2;
      const bindings = _State_0._1;
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$2 = "[role=\"status\"]";
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_root, "querySelector", [_p$2]);
      let _tmp$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$4 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$4, "textContent");
      const _p$3 = "";
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "equal", [_tmp$5, _p$3]);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$4 = ".document-tool-empty";
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_root, "querySelector", [_p$4]);
      let _tmp$7;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$7 = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$7, "textContent");
      const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
      const _p$5 = "No upcoming events";
      const _p$6 = "";
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "match", [_tmp$8, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$9, [_p$5, _p$6])]);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._6;
      const _cont = _State_1._5;
      const v_root = _State_1._4;
      const v_h = _State_1._3;
      const v_tick = _State_1._2;
      const bindings = _State_1._1;
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$2 = "[role=\"status\"]";
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_root, "querySelector", [_p$2]);
      let _tmp$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$4 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$4, "textContent");
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
      const _p$3 = "could not be loaded";
      const _p$4 = "";
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "match", [_tmp$5, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$6, [_p$3, _p$4])]);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$5 = ".document-tool-empty";
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_root, "querySelector", [_p$5]);
      let _tmp$8;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$8 = _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$7, "equal", [_tmp$8, _M0FP36vectie14moondesk_2dweb6bridge11null__value]);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _p$6 = "button[aria-label=\"Refresh\"]";
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_root, "querySelector", [_p$6]);
      let _tmp$9;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$9 = _ok._0;
      } else {
        return _bind$7;
      }
      const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$9, "click", []);
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _ok._0;
      } else {
        return _bind$8;
      }
      const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), "length"), 2]);
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _ok._0;
      } else {
        return _bind$9;
      }
      const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(1));
      const _tmp$11 = { _0: "ok", _1: true };
      const _p$7 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$2, _err_cont$2) => new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "events", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([]) }], 1)))));
      const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$10, "resolve", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$11, { _0: "json", _1: _p$7 }], 2))]);
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _ok._0;
      } else {
        return _bind$10;
      }
      const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_tick, []);
      let _tmp$12;
      if (_bind$11.$tag === 1) {
        const _ok = _bind$11;
        _tmp$12 = _ok._0;
      } else {
        return _bind$11;
      }
      const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$12, (_cont_param) => {
        let _err;
        _L: {
          const _bind$13 = _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS875(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS2548State__0(_cont_param, bindings, v_root));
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
            _cont(_payload);
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$13;
      if (_bind$12.$tag === 1) {
        const _ok = _bind$12;
        _tmp$13 = _ok._0;
      } else {
        return _bind$12;
      }
      const _tmp$14 = _tmp$13;
      if (_tmp$14.$tag === 1) {
        const _Some = _tmp$14;
        const _payload = _Some._0;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS2548State__0(_payload, bindings, v_root);
        continue;
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS876(_state) {
  const _State_0 = _state;
  const v_h = _State_0._1;
  const _cont_param = _State_0._0;
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "dom"), "window"), "close", []);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  if (_cont_param.$tag === 1) {
  } else {
    const _Err = _cont_param;
    const _cause = _Err._0;
    _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_cause);
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS877(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_root = _State_0._2;
      const bindings = _State_0._1;
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "textContent");
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
      const _p$2 = "Loading setup|could not be loaded";
      const _p$3 = "";
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "doesNotMatch", [_tmp$4, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$2, _p$3])]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$4 = "[data-setup-status]";
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_root, "querySelector", [_p$4]);
      let _tmp$7;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$7 = _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$7, "dataset"), "error");
      const _p$5 = "false";
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "equal", [_tmp$8, _p$5]);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._6;
      const _cont = _State_1._5;
      const v_root = _State_1._4;
      const v_h = _State_1._3;
      const v_tick = _State_1._2;
      const bindings = _State_1._1;
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "textContent");
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
      const _p$2 = "Loading setup";
      const _p$3 = "";
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "doesNotMatch", [_tmp$4, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$2, _p$3])]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$4 = "[data-setup-status]";
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_root, "querySelector", [_p$4]);
      let _tmp$7;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$7 = _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$7, "textContent");
      const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
      const _p$5 = "could not be loaded";
      const _p$6 = "";
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "match", [_tmp$8, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$9, [_p$5, _p$6])]);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      const _p$7 = "[data-action=\"refresh\"]";
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_root, "querySelector", [_p$7]);
      let _tmp$10;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$10 = _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$10, "click", []);
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _ok._0;
      } else {
        return _bind$7;
      }
      const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "textContent");
      const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
      const _p$8 = "Loading setup";
      const _p$9 = "";
      const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$11, "match", [_tmp$12, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$13, [_p$8, _p$9])]);
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _ok._0;
      } else {
        return _bind$8;
      }
      const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(1));
      const _tmp$15 = { _0: "ok", _1: true };
      const _p$10 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
        const _tmp$16 = { _0: "skills", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([]) };
        const _p$11 = "Saved instructions";
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$16, { _0: "instructions", _1: _p$11 }], 2))));
      });
      const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$14, "resolve", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$15, { _0: "json", _1: _p$10 }], 2))]);
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _ok._0;
      } else {
        return _bind$9;
      }
      const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_tick, []);
      let _tmp$16;
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _tmp$16 = _ok._0;
      } else {
        return _bind$10;
      }
      const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$16, (_cont_param) => {
        let _err;
        _L: {
          const _bind$12 = _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS877(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS3058State__0(_cont_param, bindings, v_root));
          let _bind$13;
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _bind$13 = _ok._0;
          } else {
            const _err$2 = _bind$12;
            _err = _err$2._0;
            break _L;
          }
          if (_bind$13 === undefined) {
            return;
          } else {
            const _Some = _bind$13;
            const _payload = _Some;
            _cont(_payload);
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$17;
      if (_bind$11.$tag === 1) {
        const _ok = _bind$11;
        _tmp$17 = _ok._0;
      } else {
        return _bind$11;
      }
      const _tmp$18 = _tmp$17;
      if (_tmp$18.$tag === 1) {
        const _Some = _tmp$18;
        const _payload = _Some._0;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS3058State__0(_payload, bindings, v_root);
        continue;
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS878(_state) {
  const _State_0 = _state;
  const v_h = _State_0._1;
  const _cont_param = _State_0._0;
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "dom"), "window"), "close", []);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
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
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_failure);
    let _tmp$2;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$2 = _ok._0;
    } else {
      return _bind$4;
    }
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$2));
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS879(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_root = _State_0._2;
        const bindings = _State_0._1;
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$2 = "[role=\"status\"]";
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_root, "querySelector", [_p$2]);
        let _tmp$4;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$4 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$4, "textContent");
        const _p$3 = "";
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "equal", [_tmp$5, _p$3]);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$4 = ".document-tool-empty";
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_root, "querySelector", [_p$4]);
        let _tmp$7;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$7 = _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$7, "textContent");
        const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$5 = "No messages";
        const _p$6 = "";
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "match", [_tmp$8, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$9, [_p$5, _p$6])]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$7 = "[aria-label=\"Refresh\"]";
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_root, "querySelector", [_p$7]);
        let _tmp$11;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$11 = _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$10, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$11, "disabled"), false]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._7;
        const _cont = _State_1._6;
        const v_payload = _State_1._5;
        const v_root$2 = _State_1._4;
        const v_h = _State_1._3;
        const v_tick = _State_1._2;
        const bindings$2 = _State_1._1;
        const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _p$8 = "[role=\"status\"]";
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_root$2, "querySelector", [_p$8]);
        let _tmp$13;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$13 = _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$13, "textContent");
        const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$9 = "could not be loaded";
        const _p$10 = "";
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$12, "match", [_tmp$14, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$15, [_p$9, _p$10])]);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _p$11 = ".document-tool-empty";
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_root$2, "querySelector", [_p$11]);
        let _tmp$17;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$17 = _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$16, "equal", [_tmp$17, _M0FP36vectie14moondesk_2dweb6bridge11null__value]);
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        const _p$12 = "[aria-label=\"Refresh\"]";
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_root$2, "querySelector", [_p$12]);
        let _tmp$18;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$18 = _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$18, "click", []);
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _ok._0;
        } else {
          return _bind$14;
        }
        const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(2));
        const _tmp$20 = { _0: "ok", _1: true };
        const _p$13 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$2, _err_cont$2) => new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(v_payload)));
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$19, "resolve", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$20, { _0: "json", _1: _p$13 }], 2))]);
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _ok._0;
        } else {
          return _bind$15;
        }
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_tick, []);
        let _tmp$21;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$21 = _ok._0;
        } else {
          return _bind$16;
        }
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$21, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$18 = _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS879(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS3618State__0(_cont_param, bindings$2, v_root$2));
            let _bind$19;
            if (_bind$18.$tag === 1) {
              const _ok = _bind$18;
              _bind$19 = _ok._0;
            } else {
              const _err$2 = _bind$18;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$19 === undefined) {
              return;
            } else {
              const _Some = _bind$19;
              const _payload = _Some;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$22;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _tmp$22 = _ok._0;
        } else {
          return _bind$17;
        }
        const _tmp$23 = _tmp$22;
        if (_tmp$23.$tag === 1) {
          const _Some = _tmp$23;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS3618State__0(_payload, bindings$2, v_root$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._7;
        const _cont$2 = _State_2._6;
        const v_payload$2 = _State_2._5;
        const v_root$3 = _State_2._4;
        const v_h$2 = _State_2._3;
        const v_tick$2 = _State_2._2;
        const bindings$3 = _State_2._1;
        const _p$14 = "[aria-label=\"Refresh\"]";
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_root$3, "querySelector", [_p$14]);
        let _tmp$24;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$24 = _ok._0;
        } else {
          return _bind$18;
        }
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$24, "click", []);
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _ok._0;
        } else {
          return _bind$19;
        }
        const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
        const _p$15 = ".document-tool-empty";
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_root$3, "querySelector", [_p$15]);
        let _tmp$26;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _tmp$26 = _ok._0;
        } else {
          return _bind$20;
        }
        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$25, "equal", [_tmp$26, _M0FP36vectie14moondesk_2dweb6bridge11null__value]);
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _ok._0;
        } else {
          return _bind$21;
        }
        const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$2, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "resolve", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "ok", _1: false }], 1))]);
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _ok._0;
        } else {
          return _bind$22;
        }
        const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_tick$2, []);
        let _tmp$27;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _tmp$27 = _ok._0;
        } else {
          return _bind$23;
        }
        const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$27, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$25 = _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS879(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS3618State__1(_cont_param, bindings$3, v_tick$2, v_h$2, v_root$3, v_payload$2, _cont$2, _err_cont$2));
            let _bind$26;
            if (_bind$25.$tag === 1) {
              const _ok = _bind$25;
              _bind$26 = _ok._0;
            } else {
              const _err$2 = _bind$25;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$26 === undefined) {
              return;
            } else {
              const _Some = _bind$26;
              const _payload = _Some;
              _cont$2(_payload);
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$28;
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _tmp$28 = _ok._0;
        } else {
          return _bind$24;
        }
        const _tmp$29 = _tmp$28;
        if (_tmp$29.$tag === 1) {
          const _Some = _tmp$29;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS3618State__1(_payload, bindings$3, v_tick$2, v_h$2, v_root$3, v_payload$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS880(_state) {
  const _State_0 = _state;
  const v_h = _State_0._1;
  const _cont_param = _State_0._0;
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "dom"), "window"), "close", []);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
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
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_failure);
    let _tmp$2;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$2 = _ok._0;
    } else {
      return _bind$4;
    }
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$2));
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS881(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_root = _State_0._2;
        const bindings = _State_0._1;
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
        const _p$2 = "button";
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_root, "querySelectorAll", [_p$2]);
        let _tmp$5;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$5 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "from", [_tmp$5])]));
        const _p$3 = (v_button) => {
          const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_button, "textContent");
          const _p$4 = "Design";
          const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$7, _p$4);
          return _p$5;
        };
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "find", [_p$3]);
        let _tmp$7;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$7 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$8 = _tmp$7;
        const _p$4 = "aria-pressed";
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$8, "getAttribute", [_p$4]);
        let _tmp$9;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$9 = _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$10 = _tmp$9;
        const _p$5 = "true";
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "equal", [_tmp$10, _p$5]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$6 = ".document-tool-empty";
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_root, "querySelector", [_p$6]);
        let _tmp$12;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$12 = _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$11, "ok", [_tmp$12]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._7;
        const _cont = _State_1._6;
        const v_payload = _State_1._5;
        const v_root$2 = _State_1._4;
        const v_h = _State_1._3;
        const v_tick = _State_1._2;
        const bindings$2 = _State_1._1;
        const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(2)), "url");
        const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$7 = "channel=design";
        const _p$8 = "";
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$13, "match", [_tmp$14, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$15, [_p$7, _p$8])]);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _p$9 = ".document-tool-empty";
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_root$2, "querySelector", [_p$9]);
        let _tmp$17;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$17 = _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$16, "equal", [_tmp$17, _M0FP36vectie14moondesk_2dweb6bridge11null__value]);
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(2));
        const _tmp$19 = { _0: "ok", _1: true };
        const _p$10 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$2, _err_cont$2) => new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(v_payload)));
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$18, "resolve", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$19, { _0: "json", _1: _p$10 }], 2))]);
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_tick, []);
        let _tmp$20;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$20 = _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$20, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$15 = _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS881(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS4348State__0(_cont_param, bindings$2, v_root$2));
            let _bind$16;
            if (_bind$15.$tag === 1) {
              const _ok = _bind$15;
              _bind$16 = _ok._0;
            } else {
              const _err$2 = _bind$15;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$16 === undefined) {
              return;
            } else {
              const _Some = _bind$16;
              const _payload = _Some;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$21;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$21 = _ok._0;
        } else {
          return _bind$14;
        }
        const _tmp$22 = _tmp$21;
        if (_tmp$22.$tag === 1) {
          const _Some = _tmp$22;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS4348State__0(_payload, bindings$2, v_root$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._7;
        const _cont$2 = _State_2._6;
        const v_payload$2 = _State_2._5;
        const v_root$3 = _State_2._4;
        const v_h$2 = _State_2._3;
        const v_tick$2 = _State_2._2;
        const bindings$3 = _State_2._1;
        const _p$11 = "[aria-label=\"Refresh\"]";
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_root$3, "querySelector", [_p$11]);
        let _tmp$23;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$23 = _ok._0;
        } else {
          return _bind$15;
        }
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$23, "click", []);
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _ok._0;
        } else {
          return _bind$16;
        }
        const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
        const _p$12 = "button";
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_root$3, "querySelectorAll", [_p$12]);
        let _tmp$25;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _tmp$25 = _ok._0;
        } else {
          return _bind$17;
        }
        const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$24, "from", [_tmp$25])]));
        const _p$13 = (v_button) => {
          const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_button, "textContent");
          const _p$14 = "Design";
          const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$27, _p$14);
          return _p$15;
        };
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$26, "find", [_p$13]);
        let v_design;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          v_design = _ok._0;
        } else {
          return _bind$18;
        }
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_design, "click", []);
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _ok._0;
        } else {
          return _bind$19;
        }
        const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert");
        const _p$14 = ".document-tool-empty";
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_root$3, "querySelector", [_p$14]);
        let _tmp$28;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _tmp$28 = _ok._0;
        } else {
          return _bind$20;
        }
        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$27, "equal", [_tmp$28, _M0FP36vectie14moondesk_2dweb6bridge11null__value]);
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _ok._0;
        } else {
          return _bind$21;
        }
        const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$2, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(1));
        const _tmp$30 = { _0: "ok", _1: true };
        const _p$15 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$3, _err_cont$3) => new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(v_payload$2)));
        const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$29, "resolve", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$30, { _0: "json", _1: _p$15 }], 2))]);
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _ok._0;
        } else {
          return _bind$22;
        }
        const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_tick$2, []);
        let _tmp$31;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _tmp$31 = _ok._0;
        } else {
          return _bind$23;
        }
        const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$31, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$25 = _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS881(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS4348State__1(_cont_param, bindings$3, v_tick$2, v_h$2, v_root$3, v_payload$2, _cont$2, _err_cont$2));
            let _bind$26;
            if (_bind$25.$tag === 1) {
              const _ok = _bind$25;
              _bind$26 = _ok._0;
            } else {
              const _err$2 = _bind$25;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$26 === undefined) {
              return;
            } else {
              const _Some = _bind$26;
              const _payload = _Some;
              _cont$2(_payload);
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$32;
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _tmp$32 = _ok._0;
        } else {
          return _bind$24;
        }
        const _tmp$33 = _tmp$32;
        if (_tmp$33.$tag === 1) {
          const _Some = _tmp$33;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS4348State__1(_payload, bindings$3, v_tick$2, v_h$2, v_root$3, v_payload$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS882(_state) {
  const _State_0 = _state;
  const v_h = _State_0._1;
  const _cont_param = _State_0._0;
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "dom"), "window"), "close", []);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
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
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_failure);
    let _tmp$2;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$2 = _ok._0;
    } else {
      return _bind$4;
    }
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$2));
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS883(_state) {
  const _State_0 = _state;
  const v_root = _State_0._3;
  const v_chosen = _State_0._2;
  const bindings = _State_0._1;
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _p$2 = ".document-tool-empty";
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_root, "querySelector", [_p$2]);
  let _tmp$3;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$3 = _ok._0;
  } else {
    return _bind$3;
  }
  const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$3, "textContent");
  const _p$3 = "No scheduled work";
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$2, "equal", [_tmp$4, _p$3]);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
  const _p$4 = "button";
  const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_root, "querySelectorAll", [_p$4]);
  let _tmp$6;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _tmp$6 = _ok._0;
  } else {
    return _bind$5;
  }
  const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "from", [_tmp$6]);
  let _tmp$7;
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _tmp$7 = _ok._0;
  } else {
    return _bind$6;
  }
  const _tmp$8 = _tmp$7;
  const _p$5 = (v_button) => {
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_button, "textContent");
    const _p$6 = "View results";
    const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$9, _p$6);
    return _p$7;
  };
  const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$8, "find", [_p$5]);
  let _tmp$9;
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _tmp$9 = _ok._0;
  } else {
    return _bind$7;
  }
  const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$9, "click", []);
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    _ok._0;
  } else {
    return _bind$8;
  }
  const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [v_chosen.val, 1]);
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    _ok._0;
  } else {
    return _bind$9;
  }
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS884(_state) {
  const _State_0 = _state;
  const v_h = _State_0._1;
  const _cont_param = _State_0._0;
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "dom"), "window"), "close", []);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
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
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_failure);
    let _tmp$2;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$2 = _ok._0;
    } else {
      return _bind$4;
    }
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$2));
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS885(_state) {
  const _State_0 = _state;
  const v_root = _State_0._3;
  const v_opened = _State_0._2;
  const bindings = _State_0._1;
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
  const _p$2 = "button";
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_root, "querySelectorAll", [_p$2]);
  let _tmp$3;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$3 = _ok._0;
  } else {
    return _bind$3;
  }
  const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "from", [_tmp$3])]));
  const _p$3 = (v_button) => {
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_button, "textContent");
    const _p$4 = "Open last run";
    const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$5, _p$4);
    return _p$5;
  };
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$4, "filter", [_p$3]);
  let v_links;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    v_links = _ok._0;
  } else {
    return _bind$4;
  }
  const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_links, "length"), 1]);
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _ok._0;
  } else {
    return _bind$5;
  }
  const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_links, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "click", []);
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _ok._0;
  } else {
    return _bind$6;
  }
  const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _p$4 = "chat-b";
  const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "deepEqual", [v_opened, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$4])]);
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _ok._0;
  } else {
    return _bind$7;
  }
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS886(_state) {
  const _State_0 = _state;
  const v_h = _State_0._1;
  const _cont_param = _State_0._0;
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "dom"), "window"), "close", []);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  if (_cont_param.$tag === 1) {
  } else {
    const _Err = _cont_param;
    const _cause = _Err._0;
    _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_cause);
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS887(_state) {
  const _State_0 = _state;
  const v_root = _State_0._2;
  const bindings = _State_0._1;
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _p$2 = "[role=\"status\"]";
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_root, "querySelector", [_p$2]);
  let _tmp$3;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$3 = _ok._0;
  } else {
    return _bind$3;
  }
  const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$3, "textContent");
  const _p$3 = "";
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$2, "equal", [_tmp$4, _p$3]);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
  const _p$4 = ".workspace-room-message [data-i18n-scope=\"content\"]";
  const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_root, "querySelectorAll", [_p$4]);
  let _tmp$7;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _tmp$7 = _ok._0;
  } else {
    return _bind$5;
  }
  const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "from", [_tmp$7])]));
  const _p$5 = (v_node) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_node, "textContent");
  const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$8, "map", [_p$5]);
  let _tmp$9;
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _tmp$9 = _ok._0;
  } else {
    return _bind$6;
  }
  const _tmp$10 = _tmp$9;
  const _p$6 = "Review";
  const _p$7 = "Results";
  const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "deepEqual", [_tmp$10, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$6, _p$7])]);
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _ok._0;
  } else {
    return _bind$7;
  }
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS888(_state) {
  const _State_0 = _state;
  const v_h = _State_0._1;
  const _cont_param = _State_0._0;
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "dom"), "window"), "close", []);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  if (_cont_param.$tag === 1) {
  } else {
    const _Err = _cont_param;
    const _cause = _Err._0;
    _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_cause);
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS889(_state) {
  const _State_0 = _state;
  const v_root = _State_0._4;
  const v_body = _State_0._3;
  const v_h = _State_0._2;
  const bindings = _State_0._1;
  const _p$2 = ".workspace-room-compose-actions button";
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_root, "querySelector", [_p$2]);
  let v_submit;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    v_submit = _ok._0;
  } else {
    return _bind$3;
  }
  const _p$3 = ".workspace-room-new-channel button";
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_root, "querySelector", [_p$3]);
  let v_create;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    v_create = _ok._0;
  } else {
    return _bind$4;
  }
  const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_submit, "disabled"), true]);
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _ok._0;
  } else {
    return _bind$5;
  }
  const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_create, "disabled"), true]);
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _ok._0;
  } else {
    return _bind$6;
  }
  const _p$4 = ".workspace-room-profile input";
  const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_root, "querySelector", [_p$4]);
  let v_name;
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    v_name = _ok._0;
  } else {
    return _bind$7;
  }
  const _p$5 = "Local reviewer";
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_name, "value", _p$5);
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "window"), "Event");
  const _p$6 = "input";
  const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$2, [_p$6]);
  let _tmp$3;
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    _tmp$3 = _ok._0;
  } else {
    return _bind$8;
  }
  const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_name, "dispatchEvent", [_tmp$3]);
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    _ok._0;
  } else {
    return _bind$9;
  }
  const _p$7 = "textarea";
  const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_root, "querySelector", [_p$7]);
  let _tmp$4;
  if (_bind$10.$tag === 1) {
    const _ok = _bind$10;
    _tmp$4 = _ok._0;
  } else {
    return _bind$10;
  }
  v_body.val = _tmp$4;
  const _tmp$5 = v_body.val;
  const _p$8 = "  ";
  _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$5, "value", _p$8);
  const _tmp$6 = v_body.val;
  const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "window"), "Event");
  const _p$9 = "input";
  const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$7, [_p$9]);
  let _tmp$8;
  if (_bind$11.$tag === 1) {
    const _ok = _bind$11;
    _tmp$8 = _ok._0;
  } else {
    return _bind$11;
  }
  const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "dispatchEvent", [_tmp$8]);
  if (_bind$12.$tag === 1) {
    const _ok = _bind$12;
    _ok._0;
  } else {
    return _bind$12;
  }
  const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_submit, "disabled"), true]);
  if (_bind$13.$tag === 1) {
    const _ok = _bind$13;
    _ok._0;
  } else {
    return _bind$13;
  }
  const _tmp$9 = v_body.val;
  const _p$10 = "An unsent question";
  _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$9, "value", _p$10);
  const _tmp$10 = v_body.val;
  const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "window"), "Event");
  const _p$11 = "input";
  const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$11, [_p$11]);
  let _tmp$12;
  if (_bind$14.$tag === 1) {
    const _ok = _bind$14;
    _tmp$12 = _ok._0;
  } else {
    return _bind$14;
  }
  const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$10, "dispatchEvent", [_tmp$12]);
  if (_bind$15.$tag === 1) {
    const _ok = _bind$15;
    _ok._0;
  } else {
    return _bind$15;
  }
  const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_submit, "disabled"), false]);
  if (_bind$16.$tag === 1) {
    const _ok = _bind$16;
    _ok._0;
  } else {
    return _bind$16;
  }
  const _p$12 = ".workspace-room-new-channel input";
  const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_root, "querySelector", [_p$12]);
  let v_channel;
  if (_bind$17.$tag === 1) {
    const _ok = _bind$17;
    v_channel = _ok._0;
  } else {
    return _bind$17;
  }
  const _p$13 = "Review";
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_channel, "value", _p$13);
  const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "window"), "Event");
  const _p$14 = "input";
  const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$13, [_p$14]);
  let _tmp$14;
  if (_bind$18.$tag === 1) {
    const _ok = _bind$18;
    _tmp$14 = _ok._0;
  } else {
    return _bind$18;
  }
  const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_channel, "dispatchEvent", [_tmp$14]);
  if (_bind$19.$tag === 1) {
    const _ok = _bind$19;
    _ok._0;
  } else {
    return _bind$19;
  }
  const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_create, "disabled"), false]);
  if (_bind$20.$tag === 1) {
    const _ok = _bind$20;
    _ok._0;
  } else {
    return _bind$20;
  }
  const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
  const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), "slice", [1]);
  let _tmp$16;
  if (_bind$21.$tag === 1) {
    const _ok = _bind$21;
    _tmp$16 = _ok._0;
  } else {
    return _bind$21;
  }
  const _tmp$17 = _tmp$16;
  const _p$15 = (v_request) => {
    const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_request, "options"), "body")]), "action");
    const _p$16 = "presence";
    const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$18, _p$16);
    return _p$17;
  };
  const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$17, "every", [_p$15]);
  let _tmp$18;
  if (_bind$22.$tag === 1) {
    const _ok = _bind$22;
    _tmp$18 = _ok._0;
  } else {
    return _bind$22;
  }
  const _tmp$19 = _tmp$18;
  const _p$16 = "typing never posts a message or creates a channel";
  const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$15, "ok", [_tmp$19, _p$16]);
  if (_bind$23.$tag === 1) {
    const _ok = _bind$23;
    _ok._0;
  } else {
    return _bind$23;
  }
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS890(_state) {
  const _State_0 = _state;
  const v_h = _State_0._1;
  const _cont_param = _State_0._0;
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "dom"), "window"), "close", []);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  if (_cont_param.$tag === 1) {
  } else {
    const _Err = _cont_param;
    const _cause = _Err._0;
    _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_cause);
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS891(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_h = _State_0._2;
        const bindings = _State_0._1;
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "api"), "featureState"), "preferences_status");
        const _p$2 = "";
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "equal", [_tmp$4, _p$2]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "window"), "document");
        const _p$3 = "select[aria-label=\"Preference type\"]";
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "querySelector", [_p$3]);
        let _tmp$7;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$7 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$7, "value");
        const _p$4 = "preference";
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "equal", [_tmp$8, _p$4]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._5;
        const _cont = _State_1._4;
        const v_h$2 = _State_1._3;
        const v_tick = _State_1._2;
        const bindings$2 = _State_1._1;
        const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$2, "requests"), "length");
        const _p$5 = "failure must not cause a render/retry loop";
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$9, "equal", [_tmp$10, 1, _p$5]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert");
        const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$2, "api"), "featureState"), "preferences_status");
        const _p$6 = "Preferences could not be loaded";
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$11, "equal", [_tmp$12, _p$6]);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$2, "window"), "document");
        const _p$7 = "button[aria-label=\"Refresh\"]";
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$13, "querySelector", [_p$7]);
        let _tmp$14;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$14 = _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$14, "click", []);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$2, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$2, "requests"), "length"), 2]);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h$2, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(1));
        const _tmp$16 = { _0: "ok", _1: true };
        const _p$8 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$2, _err_cont$2) => new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preferences", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([]) }], 1)))));
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$15, "resolve", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$16, { _0: "json", _1: _p$8 }], 2))]);
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_tick, []);
        let _tmp$17;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$17 = _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$17, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$14 = _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS891(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS6608State__0(_cont_param, bindings$2, v_h$2));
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
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$18;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$18 = _ok._0;
        } else {
          return _bind$13;
        }
        const _tmp$19 = _tmp$18;
        if (_tmp$19.$tag === 1) {
          const _Some = _tmp$19;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS6608State__0(_payload, bindings$2, v_h$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._5;
        const _cont$2 = _State_2._4;
        const v_h$3 = _State_2._3;
        const v_tick$2 = _State_2._2;
        const bindings$3 = _State_2._1;
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_tick$2, []);
        let _tmp$20;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$20 = _ok._0;
        } else {
          return _bind$14;
        }
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$20, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$16 = _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS891(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS6608State__1(_cont_param, bindings$3, v_tick$2, v_h$3, _cont$2, _err_cont$2));
            let _bind$17;
            if (_bind$16.$tag === 1) {
              const _ok = _bind$16;
              _bind$17 = _ok._0;
            } else {
              const _err$2 = _bind$16;
              _err = _err$2._0;
              break _L$2;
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
        let _tmp$21;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$21 = _ok._0;
        } else {
          return _bind$15;
        }
        const _tmp$22 = _tmp$21;
        if (_tmp$22.$tag === 1) {
          const _Some = _tmp$22;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS6608State__1(_payload, bindings$3, v_tick$2, v_h$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS892(_state) {
  const _State_0 = _state;
  const v_h = _State_0._1;
  const _cont_param = _State_0._0;
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "dom"), "window"), "close", []);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  if (_cont_param.$tag === 1) {
  } else {
    const _Err = _cont_param;
    const _cause = _Err._0;
    _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_cause);
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS893(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_h = _State_0._2;
      const bindings = _State_0._1;
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "api");
      const _p$2 = "draft-A";
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "setWorkspace", [_p$2]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "api"), "draw", []);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "window"), "document");
      const _p$3 = "textarea";
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "querySelector", [_p$3]);
      let _tmp$6;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$6 = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$6, "value");
      const _p$4 = "Keep filenames intact";
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$4, "equal", [_tmp$7, _p$4]);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), "length");
      const _p$5 = "only the expected book reads occurred";
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$8, "equal", [_tmp$9, 3, _p$5]);
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _ok._0;
      } else {
        return _bind$7;
      }
      const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests");
      const _p$6 = (v_request) => {
        const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_request, "url")]);
        const _p$7 = "/api/preferences/agent-memory?";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$12, "includes", [_p$7]);
      };
      const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$11, "every", [_p$6]);
      let _tmp$12;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$12 = _ok._0;
      } else {
        return _bind$8;
      }
      const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$10, "ok", [_tmp$12]);
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _ok._0;
      } else {
        return _bind$9;
      }
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._5;
      const _cont = _State_1._4;
      const v_h = _State_1._3;
      const v_tick = _State_1._2;
      const bindings = _State_1._1;
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "window"), "document");
      const _p$2 = ".agent-preference-form input";
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "querySelector", [_p$2]);
      let v_input;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        v_input = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "window"), "document");
      const _p$3 = ".agent-preference-form textarea";
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$4, "querySelector", [_p$3]);
      let v_detail;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        v_detail = _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "window"), "document");
      const _p$4 = "button[type=\"submit\"]";
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "querySelector", [_p$4]);
      let v_save;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        v_save = _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_save, "disabled"), true]);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _p$5 = "Skills";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_input, "value", _p$5);
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "window"), "Event");
      const _p$6 = "input";
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$6, [_p$6, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "bubbles", _1: true }], 1))]);
      let _tmp$7;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$7 = _ok._0;
      } else {
        return _bind$7;
      }
      const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_input, "dispatchEvent", [_tmp$7]);
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _ok._0;
      } else {
        return _bind$8;
      }
      const _p$7 = "  ";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_detail, "value", _p$7);
      const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "window"), "Event");
      const _p$8 = "input";
      const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$8, [_p$8, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "bubbles", _1: true }], 1))]);
      let _tmp$9;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$9 = _ok._0;
      } else {
        return _bind$9;
      }
      const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_detail, "dispatchEvent", [_tmp$9]);
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _ok._0;
      } else {
        return _bind$10;
      }
      const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_save, "disabled"), true]);
      if (_bind$11.$tag === 1) {
        const _ok = _bind$11;
        _ok._0;
      } else {
        return _bind$11;
      }
      const _p$9 = "Keep filenames intact";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_detail, "value", _p$9);
      const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "window"), "Event");
      const _p$10 = "input";
      const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$10, [_p$10, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "bubbles", _1: true }], 1))]);
      let _tmp$11;
      if (_bind$12.$tag === 1) {
        const _ok = _bind$12;
        _tmp$11 = _ok._0;
      } else {
        return _bind$12;
      }
      const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_detail, "dispatchEvent", [_tmp$11]);
      if (_bind$13.$tag === 1) {
        const _ok = _bind$13;
        _ok._0;
      } else {
        return _bind$13;
      }
      const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_save, "disabled"), false]);
      if (_bind$14.$tag === 1) {
        const _ok = _bind$14;
        _ok._0;
      } else {
        return _bind$14;
      }
      const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "api"), "draw", []);
      if (_bind$15.$tag === 1) {
        const _ok = _bind$15;
        _ok._0;
      } else {
        return _bind$15;
      }
      const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "window"), "document");
      const _p$11 = "input";
      const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$13, "querySelector", [_p$11]);
      let _tmp$14;
      if (_bind$16.$tag === 1) {
        const _ok = _bind$16;
        _tmp$14 = _ok._0;
      } else {
        return _bind$16;
      }
      const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$14, "value");
      const _p$12 = "Skills";
      const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$12, "equal", [_tmp$15, _p$12]);
      if (_bind$17.$tag === 1) {
        const _ok = _bind$17;
        _ok._0;
      } else {
        return _bind$17;
      }
      const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "api");
      const _p$13 = "draft-B";
      const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$16, "setWorkspace", [_p$13]);
      if (_bind$18.$tag === 1) {
        const _ok = _bind$18;
        _ok._0;
      } else {
        return _bind$18;
      }
      const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "api"), "draw", []);
      if (_bind$19.$tag === 1) {
        const _ok = _bind$19;
        _ok._0;
      } else {
        return _bind$19;
      }
      const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "window"), "document");
      const _p$14 = "input";
      const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$18, "querySelector", [_p$14]);
      let _tmp$19;
      if (_bind$20.$tag === 1) {
        const _ok = _bind$20;
        _tmp$19 = _ok._0;
      } else {
        return _bind$20;
      }
      const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$19, "value");
      const _p$15 = "";
      const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$17, "equal", [_tmp$20, _p$15]);
      if (_bind$21.$tag === 1) {
        const _ok = _bind$21;
        _ok._0;
      } else {
        return _bind$21;
      }
      const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(1));
      const _tmp$22 = { _0: "ok", _1: true };
      const _p$16 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$2, _err_cont$2) => new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preferences", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([]) }], 1)))));
      const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$21, "resolve", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$22, { _0: "json", _1: _p$16 }], 2))]);
      if (_bind$22.$tag === 1) {
        const _ok = _bind$22;
        _ok._0;
      } else {
        return _bind$22;
      }
      const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_tick, []);
      let _tmp$23;
      if (_bind$23.$tag === 1) {
        const _ok = _bind$23;
        _tmp$23 = _ok._0;
      } else {
        return _bind$23;
      }
      const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$23, (_cont_param) => {
        let _err;
        _L: {
          const _bind$25 = _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS893(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS7248State__0(_cont_param, bindings, v_h));
          let _bind$26;
          if (_bind$25.$tag === 1) {
            const _ok = _bind$25;
            _bind$26 = _ok._0;
          } else {
            const _err$2 = _bind$25;
            _err = _err$2._0;
            break _L;
          }
          if (_bind$26 === undefined) {
            return;
          } else {
            const _Some = _bind$26;
            const _payload = _Some;
            _cont(_payload);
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
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS7248State__0(_payload, bindings, v_h);
        continue;
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initialize(bindings) {
  const v_surface_runtime = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _p$2 = (v_file, _v_exports) => {
    const v_window = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_view = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_draw = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _p$3 = () => {
      const _tmp$2 = v_view.val;
      const _p$4 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_window.val, "document"), "body"), "replaceChildren", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_view.val, "renderPreferencesTab", [])]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "set_render", [_p$4]);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge4call(v_view.val, "get_render", []), []);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    v_draw.val = _p$3;
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "JSDOM");
    const _p$4 = "<main></main>";
    const _p$5 = "http://localhost/?locale=zh-Hans";
    const _tmp$3 = { _0: "url", _1: _p$5 };
    const _p$6 = "outside-only";
    const v_dom = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$4, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, { _0: "runScripts", _1: _p$6 }], 2))]);
    v_window.val = _M0FP36vectie14moondesk_2dweb6bridge3get(v_dom, "window");
    const v_requests = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const _tmp$4 = v_window.val;
    const _p$7 = (v_url, v_options) => {
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("Promise");
      const _p$8 = (v_resolve) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_requests, "push", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "url", _1: v_url }, { _0: "options", _1: v_options }, { _0: "resolve", _1: v_resolve }], 3))]);
      return _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$8]);
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$4, "fetch", _p$7);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _tmp$6 = v_window.val;
    const _tmp$7 = { _0: "localDateTime", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "localDateTime") };
    const _tmp$8 = { _0: "zonedInputSeconds", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "zonedInputSeconds") };
    const _tmp$9 = { _0: "scheduleOccurrences", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "scheduleOccurrences") };
    const _tmp$10 = { _0: "iconMarkup", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "iconMarkup") };
    const _tmp$11 = { _0: "setIconButton", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "setIconButton") };
    const _tmp$12 = { _0: "syncKnowledgeActions", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "syncKnowledgeActions") };
    const _tmp$13 = { _0: "captureKnowledgeDraft", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "captureKnowledgeDraft") };
    const _p$8 = () => _M0FP36vectie14moondesk_2dweb6bridge7missing;
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "assign", [_tmp$6, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, _tmp$8, _tmp$9, _tmp$10, _tmp$11, _tmp$12, _tmp$13, { _0: "requestAnimationFrame", _1: _p$8 }], 8))]);
    v_view.val = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "instantiate"), [v_file, v_window.val]);
    const _tmp$14 = v_window.val;
    const object_1334 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_1334, v_view.val]);
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_1334, "draw", v_draw.val);
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_1334, "attach", v_draw.val);
    const _p$9 = (v_id) => {
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge4call(v_view.val, "get_serverState", []), "workspace_id", v_id);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_1334, "setWorkspace", _p$9);
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$14, "surface", object_1334);
    return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "dom", _1: v_dom }, { _0: "window", _1: v_window.val }, { _0: "requests", _1: v_requests }, { _0: "api", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_window.val, "surface") }], 4));
  };
  v_surface_runtime.val = _p$2;
  const _p$3 = () => {
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Promise");
    const _p$4 = (v_resolve) => _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("setTimeout"), [v_resolve, 0]);
    return _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$4]);
  };
  const v_tick = _p$3;
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$4 = "calendar presents pending, error, retry and empty states in order";
  const _p$5 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$3 = v_surface_runtime.val;
    const _p$6 = "./book-calendar-runtime.js";
    const _p$7 = "renderBookCalendar";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [_p$6, _p$7]);
    let v_h;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_h = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "api");
      const _p$8 = "calendar-test";
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$4, "renderBookCalendar", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "workspace_id", _1: _p$8 }], 1))]);
      let v_root;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        v_root = _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "window"), "document"), "body"), "append", [v_root]);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$9 = "[role=\"status\"]";
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_root, "querySelector", [_p$9]);
      let _tmp$6;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$6 = _ok._0;
      } else {
        return _bind$7;
      }
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$6, "textContent");
      const _p$10 = "Loading calendar…";
      const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "equal", [_tmp$7, _p$10]);
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _ok._0;
      } else {
        return _bind$8;
      }
      const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$11 = ".document-tool-empty";
      const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_root, "querySelector", [_p$11]);
      let _tmp$9;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$9 = _ok._0;
      } else {
        return _bind$9;
      }
      const _tmp$10 = _tmp$9;
      const _p$12 = "pending is not an empty result";
      const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$8, "equal", [_tmp$10, _M0FP36vectie14moondesk_2dweb6bridge11null__value, _p$12]);
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _ok._0;
      } else {
        return _bind$10;
      }
      const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "resolve", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "ok", _1: false }], 1))]);
      if (_bind$11.$tag === 1) {
        const _ok = _bind$11;
        _ok._0;
      } else {
        return _bind$11;
      }
      const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_tick, []);
      let _tmp$11;
      if (_bind$12.$tag === 1) {
        const _ok = _bind$12;
        _tmp$11 = _ok._0;
      } else {
        return _bind$12;
      }
      const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$11, (_cont_param) => {
        let _err;
        _L: {
          const _bind$14 = _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS875(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS2548State__1(_cont_param, bindings, v_tick, v_h, v_root, _cont$2, _err_cont$2));
          let _bind$15;
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            _bind$15 = _ok._0;
          } else {
            const _err$2 = _bind$14;
            _err = _err$2._0;
            break _L;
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
        return _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS875(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS2548State__1(_payload, bindings, v_tick, v_h, v_root, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS874(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS2508State__0(_cont_param, v_h));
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
      return _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS874(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS2508State__0(_payload, v_h));
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$4, _p$5]);
  const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$6 = "setup failure ends loading and refresh recovers without showing stale failure";
  const _p$7 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$4 = v_surface_runtime.val;
    const _p$8 = "./mooncode-setup-runtime.js";
    const _p$9 = "mount";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$4, [_p$8, _p$9]);
    let v_h;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_h = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "window"), "document");
      const _p$10 = "main";
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "querySelector", [_p$10]);
      let v_root;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        v_root = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "dataset");
      const _p$11 = "setup-retry";
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$6, "workspaceId", _p$11);
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "api"), "mount", [v_root]);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "textContent");
      const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
      const _p$12 = "Loading setup";
      const _p$13 = "";
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$7, "match", [_tmp$8, _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$9, [_p$12, _p$13])]);
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _ok._0;
      } else {
        return _bind$7;
      }
      const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$14 = "[data-action=\"refresh\"]";
      const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_root, "querySelector", [_p$14]);
      let _tmp$11;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$11 = _ok._0;
      } else {
        return _bind$8;
      }
      const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$10, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$11, "disabled"), true]);
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _ok._0;
      } else {
        return _bind$9;
      }
      const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(0));
      const _tmp$13 = { _0: "ok", _1: false };
      const _p$15 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$3, _err_cont$3) => new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)))));
      const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$12, "resolve", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$13, { _0: "json", _1: _p$15 }], 2))]);
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _ok._0;
      } else {
        return _bind$10;
      }
      const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_tick, []);
      let _tmp$14;
      if (_bind$11.$tag === 1) {
        const _ok = _bind$11;
        _tmp$14 = _ok._0;
      } else {
        return _bind$11;
      }
      const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$14, (_cont_param) => {
        let _err;
        _L: {
          const _bind$13 = _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS877(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS3058State__1(_cont_param, bindings, v_tick, v_h, v_root, _cont$2, _err_cont$2));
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
        return _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS877(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS3058State__1(_payload, bindings, v_tick, v_h, v_root, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS876(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS3018State__0(_cont_param, v_h));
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
      return _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS876(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS3018State__0(_payload, v_h));
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_p$6, _p$7]);
  const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$8 = "room refresh clears an error even when the successful payload is unchanged";
  const _p$9 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$5 = v_surface_runtime.val;
    const _p$10 = "./workspace-room-runtime.js";
    const _p$11 = "renderWorkspaceRoom";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$5, [_p$10, _p$11]);
    let v_h;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_h = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "api");
      const _p$12 = "room-retry";
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "renderWorkspaceRoom", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "workspace_id", _1: _p$12 }], 1))]);
      let v_root;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        v_root = _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "window"), "document"), "body"), "append", [v_root]);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _p$13 = "general";
      const _tmp$7 = { _0: "id", _1: _p$13 };
      const _p$14 = "General";
      const v_payload = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "channels", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, { _0: "title", _1: _p$14 }], 2))]) }, { _0: "messages", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([]) }, { _0: "presence", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([]) }], 3));
      const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(0));
      const _tmp$9 = { _0: "ok", _1: true };
      const _p$15 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$3, _err_cont$3) => new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(v_payload)));
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$8, "resolve", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$9, { _0: "json", _1: _p$15 }], 2))]);
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _ok._0;
      } else {
        return _bind$7;
      }
      const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_tick, []);
      let _tmp$10;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$10 = _ok._0;
      } else {
        return _bind$8;
      }
      const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$10, (_cont_param) => {
        let _err;
        _L: {
          const _bind$10 = _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS879(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS3618State__2(_cont_param, bindings, v_tick, v_h, v_root, v_payload, _cont$2, _err_cont$2));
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
            return;
          } else {
            const _Some = _bind$11;
            const _payload = _Some;
            _cont$2(_payload);
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$11;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$11 = _ok._0;
      } else {
        return _bind$9;
      }
      const _tmp$12 = _tmp$11;
      if (_tmp$12.$tag === 1) {
        const _Some = _tmp$12;
        const _payload = _Some._0;
        return _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS879(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS3618State__2(_payload, bindings, v_tick, v_h, v_root, v_payload, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS878(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS3578State__0(_cont_param, v_h));
        let _tmp$6;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$6 = _ok._0;
        } else {
          const _err$2 = _bind$5;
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
      return _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS878(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS3578State__0(_payload, v_h));
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [_p$8, _p$9]);
  const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$10 = "room follows a channel selected during an earlier refresh without flashing emptiness";
  const _p$11 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$6 = v_surface_runtime.val;
    const _p$12 = "./workspace-room-runtime.js";
    const _p$13 = "renderWorkspaceRoom";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$6, [_p$12, _p$13]);
    let v_h;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_h = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "api");
      const _p$14 = "room-channels";
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$7, "renderWorkspaceRoom", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "workspace_id", _1: _p$14 }], 1))]);
      let v_root;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        v_root = _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "window"), "document"), "body"), "append", [v_root]);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _p$15 = "general";
      const _tmp$8 = { _0: "id", _1: _p$15 };
      const _p$16 = "General";
      const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, { _0: "title", _1: _p$16 }], 2));
      const _p$17 = "design";
      const _tmp$10 = { _0: "id", _1: _p$17 };
      const _p$18 = "Design";
      const v_payload = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "channels", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$9, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$10, { _0: "title", _1: _p$18 }], 2))]) }, { _0: "messages", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([]) }, { _0: "presence", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([]) }], 3));
      const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(0));
      const _tmp$12 = { _0: "ok", _1: true };
      const _p$19 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$3, _err_cont$3) => new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(v_payload)));
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$11, "resolve", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$12, { _0: "json", _1: _p$19 }], 2))]);
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _ok._0;
      } else {
        return _bind$7;
      }
      const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_tick, []);
      let _tmp$13;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$13 = _ok._0;
      } else {
        return _bind$8;
      }
      const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$13, (_cont_param) => {
        let _err;
        _L: {
          const _bind$10 = _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS881(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS4348State__2(_cont_param, bindings, v_tick, v_h, v_root, v_payload, _cont$2, _err_cont$2));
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
            return;
          } else {
            const _Some = _bind$11;
            const _payload = _Some;
            _cont$2(_payload);
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$14;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$14 = _ok._0;
      } else {
        return _bind$9;
      }
      const _tmp$15 = _tmp$14;
      if (_tmp$15.$tag === 1) {
        const _Some = _tmp$15;
        const _payload = _Some._0;
        return _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS881(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS4348State__2(_payload, bindings, v_tick, v_h, v_root, v_payload, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS880(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS4308State__0(_cont_param, v_h));
        let _tmp$7;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$7 = _ok._0;
        } else {
          const _err$2 = _bind$5;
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
      return _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS880(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS4308State__0(_payload, v_h));
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$5, [_p$10, _p$11]);
  const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$12 = "background shell redraw retains local tool inputs, focus and scroll without reloading it";
  const _p$13 = () => {
    const _tmp$7 = v_surface_runtime.val;
    const _p$14 = "./workspace-features-runtime.js";
    const _p$15 = "renderLocalTool, localToolPosition, restoreLocalToolPosition";
    const v_h = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [_p$14, _p$15]);
    const outcome = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
      const v_body = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "window"), "document");
      const _p$16 = "main";
      const v_root = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "querySelector", [_p$16]);
      const v_loads = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
      const _p$17 = () => {
        v_loads.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_loads.val, 1);
        v_loads.val;
        const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "window"), "document");
        const _p$18 = "div";
        const v_body$2 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "createElement", [_p$18]);
        const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "window"), "document");
        const _p$19 = "input";
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_body$2, "append", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "createElement", [_p$19])]);
        return v_body$2;
      };
      const v_create = _p$17;
      const _p$18 = "book-a";
      const _tmp$9 = { _0: "workspace_id", _1: _p$18 };
      const _p$19 = "wiki/report.md";
      const v_state = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$9, { _0: "selected_document", _1: _p$19 }], 2));
      const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "api");
      const _p$20 = "calendar";
      v_body.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "renderLocalTool", [v_state, _p$20, v_create]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "append", [v_body.val]);
      const _tmp$11 = v_body.val;
      const _p$21 = "input";
      const v_input = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "querySelector", [_p$21]);
      const _p$22 = "Unsent event";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_input, "value", _p$22);
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_input, "focus", []);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_body.val, "scrollTop", 240);
      const v_position = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "api"), "localToolPosition", []);
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "replaceChildren", []);
      const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "api");
      const object_7072 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_7072, v_state]);
      const _p$23 = "poll updated";
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_7072, "code_status", _p$23);
      const _p$24 = "calendar";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "append", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$12, "renderLocalTool", [object_7072, _p$24, v_create])]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "api"), "restoreLocalToolPosition", [v_position]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [v_loads.val, 1]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "window"), "document"), "activeElement"), v_input]);
      const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_input, "value");
      const _p$25 = "Unsent event";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$13, "equal", [_tmp$14, _p$25]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_body.val, "scrollTop"), 240]);
      const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "api");
      const _p$26 = "book-b";
      const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "workspace_id", _1: _p$26 }], 1));
      const _p$27 = "calendar";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "replaceChildren", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$15, "renderLocalTool", [_tmp$16, _p$27, v_create])]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "api"), "restoreLocalToolPosition", [v_position]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [v_loads.val, 2]);
      const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$28 = "input";
      const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "querySelector", [_p$28]), "value");
      const _p$29 = "";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$17, "equal", [_tmp$18, _p$29]);
      return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
    });
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "dom"), "window"), "close", []);
    if (outcome.$tag === 1) {
      const _Ok = outcome;
      const _x = _Ok._0;
      if (_x.$tag === 1) {
        const _Some = _x;
        const _result = _Some._0;
        return _result;
      }
    } else {
      const _Err = outcome;
      const _failure = _Err._0;
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_failure);
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [_p$12, _p$13]);
  const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$14 = "document and workflow pickers keep file names and secondary actions local";
  const _p$15 = () => {
    const _tmp$8 = v_surface_runtime.val;
    const _p$16 = "./workspace-features-runtime.js";
    const _p$17 = "renderSearch";
    const v_h = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$8, [_p$16, _p$17]);
    const outcome = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
      const _p$18 = "document";
      const _p$19 = "workflow";
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$18, _p$19]));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$9 = 0;
      while (true) {
        const _ = _tmp$9;
        if (_ < _bind$4) {
          const item_7794 = _bind$5[_];
          const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "api");
          const _tmp$11 = { _0: "purpose", _1: item_7794 };
          const _p$20 = "files";
          const _tmp$12 = { _0: "mode", _1: _p$20 };
          const _p$21 = "Skills";
          const _tmp$13 = { _0: "query", _1: _p$21 };
          const _p$22 = "Skills";
          const _tmp$14 = { _0: "title", _1: _p$22 };
          const _p$23 = "Skills";
          const _tmp$15 = { _0: "path", _1: _p$23 };
          const _p$24 = "text";
          const _tmp$16 = { _0: "kind", _1: _p$24 };
          const _p$25 = "Review";
          const _tmp$17 = { _0: "workspace_name", _1: _p$25 };
          const _p$26 = "book";
          const v_panel = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "renderSearch", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$11, _tmp$12, _tmp$13, { _0: "hits", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$14, _tmp$15, _tmp$16, _tmp$17, { _0: "workspace_id", _1: _p$26 }], 5))]) }], 4))]);
          const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
          const _p$27 = ".universal-search-modes";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$18, "equal", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_panel, "querySelector", [_p$27]), _M0FP36vectie14moondesk_2dweb6bridge11null__value]);
          const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
          const _p$28 = ".universal-result-pin";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$19, "equal", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_panel, "querySelector", [_p$28]), _M0FP36vectie14moondesk_2dweb6bridge11null__value]);
          const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
          const _p$29 = ".universal-result-main strong";
          const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_panel, "querySelector", [_p$29]), "dataset"), "i18nScope");
          const _p$30 = "content";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$20, "equal", [_tmp$21, _p$30]);
          const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
          const _p$31 = ".universal-result-main strong";
          const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_panel, "querySelector", [_p$31]), "textContent");
          const _p$32 = "Skills";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$22, "equal", [_tmp$23, _p$32]);
          const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
          const _p$33 = ".universal-search-more";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$24, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_panel, "querySelector", [_p$33]), "open"), false]);
          const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
          const _p$34 = ".universal-search-more summary";
          const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_panel, "querySelector", [_p$34]);
          const _p$35 = "aria-label";
          const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$26, "getAttribute", [_p$35]);
          const _p$36 = "More file actions";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$25, "equal", [_tmp$27, _p$36]);
          _tmp$9 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
    });
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "dom"), "window"), "close", []);
    if (outcome.$tag === 1) {
    } else {
      const _Err = outcome;
      const _cause = _Err._0;
      _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_cause);
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [_p$14, _p$15]);
  const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$16 = "calendar requires a meaningful title and increasing times before saving";
  const _p$17 = () => {
    const _tmp$9 = v_surface_runtime.val;
    const _p$18 = "./book-calendar-runtime.js";
    const _p$19 = "renderBookCalendar";
    const v_h = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [_p$18, _p$19]);
    const outcome = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
      const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "api");
      const _p$20 = "calendar-inputs";
      const v_root = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "renderBookCalendar", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "workspace_id", _1: _p$20 }], 1))]);
      const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
      const _p$21 = "button";
      const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "from", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "querySelectorAll", [_p$21])]);
      const _p$22 = (v_button) => {
        const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_button, "textContent");
        const _p$23 = "New event";
        const _p$24 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$13, _p$23);
        return _p$24;
      };
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$12, "find", [_p$22]), "click", []);
      const _p$23 = "input";
      const group_8994 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "querySelectorAll", [_p$23]);
      const v_title = _M0FP36vectie14moondesk_2dweb6bridge3get(group_8994, "0");
      const v_start = _M0FP36vectie14moondesk_2dweb6bridge3get(group_8994, "2");
      const v_end = _M0FP36vectie14moondesk_2dweb6bridge3get(group_8994, "3");
      const _p$24 = "button[type=\"submit\"]";
      const v_submit = _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "querySelector", [_p$24]);
      const _p$25 = (v_node, v_value) => {
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_node, "value", v_value);
        const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "window"), "Event");
        const _p$26 = "input";
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_node, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$13, [_p$26])]);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      const v_input = _p$25;
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_submit, "disabled"), true]);
      const _p$26 = "  ";
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_input, [v_title, _p$26]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_submit, "disabled"), true]);
      const _p$27 = "Review report";
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_input, [v_title, _p$27]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_submit, "disabled"), false]);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_input, [v_end, _M0FP36vectie14moondesk_2dweb6bridge3get(v_start, "value")]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_submit, "disabled"), true]);
      const _p$28 = "form";
      const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "querySelector", [_p$28]);
      const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "window"), "Event");
      const _p$29 = "submit";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$13, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$14, [_p$29, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "cancelable", _1: true }], 1))])]);
      const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests");
      const _p$30 = (v_request) => {
        const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_request, "options"), "method");
        const _p$31 = "POST";
        const _p$32 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$17, _p$31);
        return _p$32;
      };
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$15, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$16, "filter", [_p$30]), "length"), 0]);
      const _p$31 = "2099-12-31T23:59";
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_input, [v_end, _p$31]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_submit, "disabled"), false]);
      return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
    });
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "dom"), "window"), "close", []);
    if (outcome.$tag === 1) {
    } else {
      const _Err = outcome;
      const _cause = _Err._0;
      _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_cause);
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$8, [_p$16, _p$17]);
  const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$18 = "knowledge operations enable only when their matching field has content";
  const _p$19 = () => {
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "JSDOM");
    const _p$20 = "<main></main>";
    const v_dom = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$10, [_p$20]);
    const outcome = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
      const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_dom, "window"), "document");
      const _p$21 = "main";
      const v_root = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "querySelector", [_p$21]);
      const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "renderKnowledge");
      const _p$22 = "book";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_root, "innerHTML", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$12, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "workspaceId", _1: _p$22 }, { _0: "data", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "knowledge", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([]) }], 1)) }], 2))]));
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "syncKnowledgeActions"), [v_root]);
      const _p$23 = "knowledge-index";
      const _p$24 = "knowledge-save";
      const _p$25 = "knowledge-search";
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$23, _p$24, _p$25]));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$13 = 0;
      while (true) {
        const _ = _tmp$13;
        if (_ < _bind$4) {
          const item_10089 = _bind$5[_];
          const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
          const _p$26 = `[data-action=\"${_M0FP36vectie14moondesk_2dweb6bridge4text(item_10089)}\"]`;
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$14, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "querySelector", [_p$26]), "disabled"), true]);
          _tmp$13 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$26 = "[name=\"knowledge-path\"]";
      const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "querySelector", [_p$26]);
      const _p$27 = "Skills/report.md";
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$14, "value", _p$27);
      const _p$28 = "[name=\"knowledge-query\"]";
      const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "querySelector", [_p$28]);
      const _p$29 = "  ";
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$15, "value", _p$29);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "syncKnowledgeActions"), [v_root]);
      const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$30 = "[data-action=\"knowledge-index\"]";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$16, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "querySelector", [_p$30]), "disabled"), false]);
      const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$31 = "[data-action=\"knowledge-search\"]";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$17, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "querySelector", [_p$31]), "disabled"), true]);
      const _p$32 = "[name=\"knowledge-text\"]";
      const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "querySelector", [_p$32]);
      const _p$33 = "Original source text";
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$18, "value", _p$33);
      const _p$34 = "[name=\"knowledge-query\"]";
      const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "querySelector", [_p$34]);
      const _p$35 = "Find source";
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$19, "value", _p$35);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "syncKnowledgeActions"), [v_root]);
      const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$36 = "[data-action=\"knowledge-save\"]";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$20, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "querySelector", [_p$36]), "disabled"), false]);
      const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$37 = "[data-action=\"knowledge-search\"]";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$21, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "querySelector", [_p$37]), "disabled"), false]);
      const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$38 = "[name=\"knowledge-path\"]";
      const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "querySelector", [_p$38]), "value");
      const _p$39 = "Skills/report.md";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$22, "equal", [_tmp$23, _p$39]);
      return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
    });
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_dom, "window"), "close", []);
    if (outcome.$tag === 1) {
    } else {
      const _Err = outcome;
      const _cause = _Err._0;
      _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_cause);
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [_p$18, _p$19]);
  const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$20 = "empty schedules offer a working results action after loading completes";
  const _p$21 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$11 = v_surface_runtime.val;
    const _p$22 = "./task-schedule-runtime.js";
    const _p$23 = "renderTaskSchedules";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$11, [_p$22, _p$23]);
    let v_h;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_h = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
      const v_chosen = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
      const _p$24 = (v_tag, arg_1, arg_2) => {
        const v_class_name = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => {
          const _p$25 = "";
          return _p$25;
        });
        const v_text = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_2, () => {
          const _p$25 = "";
          return _p$25;
        });
        const v_node = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "window"), "document"), "createElement", [v_tag]);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_node, "className", v_class_name);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_node, "textContent", v_text);
        return v_node;
      };
      const v_el = _p$24;
      const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "api");
      const _p$25 = "schedule-empty";
      const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "workspaceId", _1: _p$25 }], 1));
      const _tmp$14 = { _0: "el", _1: v_el };
      const _p$26 = () => {
        v_chosen.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_chosen.val, 1);
        v_chosen.val;
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$12, "renderTaskSchedules", [_tmp$13, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$14, { _0: "onChooseResult", _1: _p$26 }], 2))]);
      let v_root;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        v_root = _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "window"), "document"), "body"), "append", [v_root]);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$27 = ".document-tool-empty";
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_root, "querySelector", [_p$27]);
      let _tmp$16;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$16 = _ok._0;
      } else {
        return _bind$7;
      }
      const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$15, "equal", [_tmp$16, _M0FP36vectie14moondesk_2dweb6bridge11null__value]);
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _ok._0;
      } else {
        return _bind$8;
      }
      const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(0));
      const _tmp$18 = { _0: "ok", _1: true };
      const _p$28 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$3, _err_cont$3) => new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "schedules", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([]) }], 1)))));
      const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$17, "resolve", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$18, { _0: "json", _1: _p$28 }], 2))]);
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _ok._0;
      } else {
        return _bind$9;
      }
      const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_tick, []);
      let _tmp$19;
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _tmp$19 = _ok._0;
      } else {
        return _bind$10;
      }
      const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$19, (_cont_param) => {
        let _err;
        _L: {
          const _bind$12 = _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS883(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS5128State__0(_cont_param, bindings, v_chosen, v_root));
          let _bind$13;
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _bind$13 = _ok._0;
          } else {
            const _err$2 = _bind$12;
            _err = _err$2._0;
            break _L;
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
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$20;
      if (_bind$11.$tag === 1) {
        const _ok = _bind$11;
        _tmp$20 = _ok._0;
      } else {
        return _bind$11;
      }
      const _tmp$21 = _tmp$20;
      if (_tmp$21.$tag === 1) {
        const _Some = _tmp$21;
        const _payload = _Some._0;
        return _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS883(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS5128State__0(_payload, bindings, v_chosen, v_root));
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS882(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS5088State__0(_cont_param, v_h));
        let _tmp$12;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$12 = _ok._0;
        } else {
          const _err$2 = _bind$5;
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
      return _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS882(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS5088State__0(_payload, v_h));
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$10, [_p$20, _p$21]);
  const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$22 = "a schedule exposes its last run only when it has a conversation to open";
  const _p$23 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$12 = v_surface_runtime.val;
    const _p$24 = "./task-schedule-runtime.js";
    const _p$25 = "renderTaskSchedules";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$12, [_p$24, _p$25]);
    let v_h;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_h = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
      const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "window"), "localStorage");
      const _p$26 = "moondesk.task-schedules.v1";
      const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
      const _p$27 = "Missing";
      const _tmp$15 = { _0: "missing", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "title", _1: _p$27 }], 1)) };
      const _p$28 = "Valid";
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$14, "stringify", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$15, { _0: "valid", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "title", _1: _p$28 }], 1)) }], 2))]);
      let _tmp$16;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$16 = _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$13, "setItem", [_p$26, _tmp$16]);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const v_opened = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
      const _p$29 = (v_tag, arg_1, arg_2) => {
        const v_class_name = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => {
          const _p$30 = "";
          return _p$30;
        });
        const v_text = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_2, () => {
          const _p$30 = "";
          return _p$30;
        });
        const v_node = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "window"), "document"), "createElement", [v_tag]);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_node, "className", v_class_name);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_node, "textContent", v_text);
        return v_node;
      };
      const v_el = _p$29;
      const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "api");
      const _p$30 = "run-links";
      const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "workspaceId", _1: _p$30 }], 1));
      const _tmp$19 = { _0: "el", _1: v_el };
      const _p$31 = (v_id) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_opened, "push", [v_id]);
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$17, "renderTaskSchedules", [_tmp$18, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$19, { _0: "onOpenRun", _1: _p$31 }], 2))]);
      let v_root;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        v_root = _ok._0;
      } else {
        return _bind$7;
      }
      const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(0));
      const _tmp$21 = { _0: "ok", _1: true };
      const _p$32 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$3, _err_cont$3) => {
        const _p$33 = "missing";
        const _tmp$22 = { _0: "id", _1: _p$33 };
        const _p$34 = "run-links";
        const _tmp$23 = { _0: "book_id", _1: _p$34 };
        const _p$35 = "command-a";
        const _tmp$24 = { _0: "last_command_id", _1: _p$35 };
        const _p$36 = "";
        const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$22, _tmp$23, _tmp$24, { _0: "session_id", _1: _p$36 }, { _0: "next_due_at", _1: 1 }], 5));
        const _p$37 = "valid";
        const _tmp$26 = { _0: "id", _1: _p$37 };
        const _p$38 = "run-links";
        const _tmp$27 = { _0: "book_id", _1: _p$38 };
        const _p$39 = "command-b";
        const _tmp$28 = { _0: "last_command_id", _1: _p$39 };
        const _p$40 = "chat-b";
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "schedules", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$25, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$26, _tmp$27, _tmp$28, { _0: "session_id", _1: _p$40 }, { _0: "next_due_at", _1: 1 }], 5))]) }], 1))));
      });
      const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$20, "resolve", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$21, { _0: "json", _1: _p$32 }], 2))]);
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _ok._0;
      } else {
        return _bind$8;
      }
      const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_tick, []);
      let _tmp$22;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$22 = _ok._0;
      } else {
        return _bind$9;
      }
      const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$22, (_cont_param) => {
        let _err;
        _L: {
          const _bind$11 = _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS885(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS5498State__0(_cont_param, bindings, v_opened, v_root));
          let _bind$12;
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _bind$12 = _ok._0;
          } else {
            const _err$2 = _bind$11;
            _err = _err$2._0;
            break _L;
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
      let _tmp$23;
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _tmp$23 = _ok._0;
      } else {
        return _bind$10;
      }
      const _tmp$24 = _tmp$23;
      if (_tmp$24.$tag === 1) {
        const _Some = _tmp$24;
        const _payload = _Some._0;
        return _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS885(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS5498State__0(_payload, bindings, v_opened, v_root));
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS884(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS5458State__0(_cont_param, v_h));
        let _tmp$13;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$13 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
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
      return _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS884(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS5458State__0(_payload, v_h));
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$11, [_p$22, _p$23]);
  const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$24 = "room shows initial loading and preserves authored messages after load";
  const _p$25 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$13 = v_surface_runtime.val;
    const _p$26 = "./workspace-room-runtime.js";
    const _p$27 = "renderWorkspaceRoom";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$13, [_p$26, _p$27]);
    let v_h;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_h = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
      const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "api");
      const _p$28 = "room-test";
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$14, "renderWorkspaceRoom", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "workspace_id", _1: _p$28 }], 1))]);
      let v_root;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        v_root = _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "window"), "document"), "body"), "append", [v_root]);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$29 = "[role=\"status\"]";
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_root, "querySelector", [_p$29]);
      let _tmp$16;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$16 = _ok._0;
      } else {
        return _bind$7;
      }
      const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$16, "textContent");
      const _p$30 = "Loading book room…";
      const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$15, "equal", [_tmp$17, _p$30]);
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _ok._0;
      } else {
        return _bind$8;
      }
      const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$31 = ".document-tool-empty";
      const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_root, "querySelector", [_p$31]);
      let _tmp$19;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$19 = _ok._0;
      } else {
        return _bind$9;
      }
      const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$18, "equal", [_tmp$19, _M0FP36vectie14moondesk_2dweb6bridge11null__value]);
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _ok._0;
      } else {
        return _bind$10;
      }
      const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(0));
      const _tmp$21 = { _0: "ok", _1: true };
      const _p$32 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$3, _err_cont$3) => {
        const _tmp$22 = { _0: "channels", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([]) };
        const _tmp$23 = { _0: "presence", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([]) };
        const _p$33 = "one";
        const _tmp$24 = { _0: "id", _1: _p$33 };
        const _p$34 = "Review";
        const _tmp$25 = { _0: "author", _1: _p$34 };
        const _p$35 = "Results";
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$22, _tmp$23, { _0: "messages", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$24, _tmp$25, { _0: "text", _1: _p$35 }, { _0: "created_at", _1: 1 }], 4))]) }], 3))));
      });
      const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$20, "resolve", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$21, { _0: "json", _1: _p$32 }], 2))]);
      if (_bind$11.$tag === 1) {
        const _ok = _bind$11;
        _ok._0;
      } else {
        return _bind$11;
      }
      const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_tick, []);
      let _tmp$22;
      if (_bind$12.$tag === 1) {
        const _ok = _bind$12;
        _tmp$22 = _ok._0;
      } else {
        return _bind$12;
      }
      const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$22, (_cont_param) => {
        let _err;
        _L: {
          const _bind$14 = _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS887(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS5868State__0(_cont_param, bindings, v_root));
          let _bind$15;
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            _bind$15 = _ok._0;
          } else {
            const _err$2 = _bind$14;
            _err = _err$2._0;
            break _L;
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
      let _tmp$23;
      if (_bind$13.$tag === 1) {
        const _ok = _bind$13;
        _tmp$23 = _ok._0;
      } else {
        return _bind$13;
      }
      const _tmp$24 = _tmp$23;
      if (_tmp$24.$tag === 1) {
        const _Some = _tmp$24;
        const _payload = _Some._0;
        return _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS887(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS5868State__0(_payload, bindings, v_root));
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS886(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS5828State__0(_cont_param, v_h));
        let _tmp$14;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$14 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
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
      return _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS886(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS5828State__0(_payload, v_h));
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$12, [_p$24, _p$25]);
  const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$26 = "room send and channel creation require a name and meaningful input";
  const _p$27 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$14 = v_surface_runtime.val;
    const _p$28 = "./workspace-room-runtime.js";
    const _p$29 = "renderWorkspaceRoom";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$14, [_p$28, _p$29]);
    let v_h;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_h = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
      const v_body = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "api");
      const _p$30 = "room-input-test";
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$15, "renderWorkspaceRoom", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "workspace_id", _1: _p$30 }], 1))]);
      let v_root;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        v_root = _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "window"), "document"), "body"), "append", [v_root]);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(0));
      const _tmp$17 = { _0: "ok", _1: true };
      const _p$31 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$3, _err_cont$3) => new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "channels", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([]) }, { _0: "presence", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([]) }, { _0: "messages", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([]) }], 3)))));
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$16, "resolve", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$17, { _0: "json", _1: _p$31 }], 2))]);
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _ok._0;
      } else {
        return _bind$7;
      }
      const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_tick, []);
      let _tmp$18;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$18 = _ok._0;
      } else {
        return _bind$8;
      }
      const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$18, (_cont_param) => {
        let _err;
        _L: {
          const _bind$10 = _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS889(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS6228State__0(_cont_param, bindings, v_h, v_body, v_root));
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
            return;
          } else {
            const _Some = _bind$11;
            const _payload = _Some;
            _cont$2(_payload);
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$19;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$19 = _ok._0;
      } else {
        return _bind$9;
      }
      const _tmp$20 = _tmp$19;
      if (_tmp$20.$tag === 1) {
        const _Some = _tmp$20;
        const _payload = _Some._0;
        return _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS889(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS6228State__0(_payload, bindings, v_h, v_body, v_root));
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS888(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS6188State__0(_cont_param, v_h));
        let _tmp$15;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$15 = _ok._0;
        } else {
          const _err$2 = _bind$5;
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
      return _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS888(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS6188State__0(_payload, v_h));
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$13, [_p$26, _p$27]);
  const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$28 = "preference load failure remains stable until explicit Refresh";
  const _p$29 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$15 = v_surface_runtime.val;
    const _p$30 = "./workspace-features-runtime.js";
    const _p$31 = "preferences";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$15, [_p$30, _p$31]);
    let v_h;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_h = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
      const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "api");
      const _p$32 = "preference-test";
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$16, "setWorkspace", [_p$32]);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "api"), "attach", []);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "api"), "featureState"), "preferences_status");
      const _p$33 = "Loading preferences…";
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$17, "equal", [_tmp$18, _p$33]);
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _ok._0;
      } else {
        return _bind$7;
      }
      const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "resolve", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "ok", _1: false }], 1))]);
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _ok._0;
      } else {
        return _bind$8;
      }
      const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_tick, []);
      let _tmp$19;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$19 = _ok._0;
      } else {
        return _bind$9;
      }
      const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$19, (_cont_param) => {
        let _err;
        _L: {
          const _bind$11 = _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS891(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS6608State__2(_cont_param, bindings, v_tick, v_h, _cont$2, _err_cont$2));
          let _bind$12;
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _bind$12 = _ok._0;
          } else {
            const _err$2 = _bind$11;
            _err = _err$2._0;
            break _L;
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
      let _tmp$20;
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _tmp$20 = _ok._0;
      } else {
        return _bind$10;
      }
      const _tmp$21 = _tmp$20;
      if (_tmp$21.$tag === 1) {
        const _Some = _tmp$21;
        const _payload = _Some._0;
        return _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS891(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS6608State__2(_payload, bindings, v_tick, v_h, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS890(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS6568State__0(_cont_param, v_h));
        let _tmp$16;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$16 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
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
      return _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS890(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS6568State__0(_payload, v_h));
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$14, [_p$28, _p$29]);
  const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$30 = "preference inputs survive redraws and remain scoped to their book without saving";
  const _p$31 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$16 = v_surface_runtime.val;
    const _p$32 = "./workspace-features-runtime.js";
    const _p$33 = "preferences";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$16, [_p$32, _p$33]);
    let v_h;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_h = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
      const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "api");
      const _p$34 = "draft-A";
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$17, "setWorkspace", [_p$34]);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "api"), "draw", []);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_h, "requests"), _M0FP36vectie14moondesk_2dweb6bridge4text(0));
      const _tmp$19 = { _0: "ok", _1: true };
      const _p$35 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$3, _err_cont$3) => new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preferences", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([]) }], 1)))));
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$18, "resolve", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$19, { _0: "json", _1: _p$35 }], 2))]);
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _ok._0;
      } else {
        return _bind$7;
      }
      const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_tick, []);
      let _tmp$20;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$20 = _ok._0;
      } else {
        return _bind$8;
      }
      const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$20, (_cont_param) => {
        let _err;
        _L: {
          const _bind$10 = _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS893(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS7248State__1(_cont_param, bindings, v_tick, v_h, _cont$2, _err_cont$2));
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
            return;
          } else {
            const _Some = _bind$11;
            const _payload = _Some;
            _cont$2(_payload);
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$21;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$21 = _ok._0;
      } else {
        return _bind$9;
      }
      const _tmp$22 = _tmp$21;
      if (_tmp$22.$tag === 1) {
        const _Some = _tmp$22;
        const _payload = _Some._0;
        return _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS893(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS7248State__1(_payload, bindings, v_tick, v_h, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS892(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS7208State__0(_cont_param, v_h));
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
      return _M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initializeN16_2aasync__driverS892(new _M0DTP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs72_24vectie_2fmoondesk_2dweb_2fsecondary__surfaces__test__mjs_2einitializeL5StateS7208State__0(_payload, v_h));
    }
  });
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$15, [_p$30, _p$31]);
  const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "test");
  const _p$32 = "setup save actions require the corresponding fields and allow clearing instructions";
  const _p$33 = () => {
    const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "JSDOM");
    const _p$34 = "<input name=\"prompt-name\"><textarea name=\"prompt-text\"></textarea><button data-action=\"save-template\"></button>\n    <input name=\"preset-name\"><select name=\"preset-model\"><option value=\"model\">Model</option></select><button data-action=\"save-preset\"></button>\n    <textarea name=\"instructions\"></textarea><button data-action=\"save-instructions\"></button>";
    const v_dom = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$17, [_p$34]);
    const outcome = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
      const v_root = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_dom, "window"), "document"), "body");
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "syncSetupActions"), [v_root]);
      const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$35 = "[data-action=\"save-template\"]";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$18, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "querySelector", [_p$35]), "disabled"), true]);
      const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$36 = "[data-action=\"save-preset\"]";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$19, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "querySelector", [_p$36]), "disabled"), true]);
      const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$37 = "[data-action=\"save-instructions\"]";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$20, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "querySelector", [_p$37]), "disabled"), false]);
      const _p$38 = "[name=\"prompt-name\"]";
      const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "querySelector", [_p$38]);
      const _p$39 = "Review";
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$21, "value", _p$39);
      const _p$40 = "[name=\"prompt-text\"]";
      const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "querySelector", [_p$40]);
      const _p$41 = "  ";
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$22, "value", _p$41);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "syncSetupActions"), [v_root]);
      const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$42 = "[data-action=\"save-template\"]";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$23, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "querySelector", [_p$42]), "disabled"), true]);
      const _p$43 = "[name=\"prompt-text\"]";
      const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "querySelector", [_p$43]);
      const _p$44 = "Review the diff";
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$24, "value", _p$44);
      const _p$45 = "[name=\"preset-name\"]";
      const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "querySelector", [_p$45]);
      const _p$46 = "Careful";
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$25, "value", _p$46);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "syncSetupActions"), [v_root]);
      const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$47 = "[data-action=\"save-template\"]";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$26, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "querySelector", [_p$47]), "disabled"), false]);
      const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
      const _p$48 = "[data-action=\"save-preset\"]";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$27, "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "querySelector", [_p$48]), "disabled"), false]);
      return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
    });
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_dom, "window"), "close", []);
    if (outcome.$tag === 1) {
    } else {
      const _Err = outcome;
      const _cause = _Err._0;
      _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_cause);
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$16, [_p$32, _p$33]);
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moondesk_2dweb30secondary__surfaces__test__mjs10initialize({meta: import.meta, "instantiate": deskImport0["instantiate"], "assert": deskImport1["default"], "readFileSync": deskImport2["readFileSync"], "test": deskImport3["default"], "JSDOM": deskImport4["JSDOM"], "localDateTime": deskImport5["localDateTime"], "zonedInputSeconds": deskImport5["zonedInputSeconds"], "scheduleOccurrences": deskImport5["scheduleOccurrences"], "iconMarkup": deskImport6["iconMarkup"], "setIconButton": deskImport6["setIconButton"], "renderKnowledge": deskImport7["renderKnowledge"], "syncKnowledgeActions": deskImport7["syncKnowledgeActions"], "captureKnowledgeDraft": deskImport7["captureKnowledgeDraft"], "syncSetupActions": deskImport8["syncSetupActions"]});
