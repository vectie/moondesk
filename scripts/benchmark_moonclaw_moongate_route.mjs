// Generated from ui/desk-web/benchmark_moonclaw_moongate_route_mjs/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "node:assert/strict"
import * as deskImport1 from "node:fs"
import * as deskImport2 from "node:http"
import * as deskImport3 from "node:child_process"
import * as deskImport4 from "node:path"
import * as deskImport5 from "node:url"
import * as deskImport6 from "node:perf_hooks"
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
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1668State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1668State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1668State__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1668State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1668State__2(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1668State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1668State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1668State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1668State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1668State__4.prototype.$tag = 4;
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1668State__5(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1668State__5.prototype.$tag = 5;
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1668State__6(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1668State__6.prototype.$tag = 6;
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1708State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1708State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1708State__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1708State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS2368State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS2368State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS2368State__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS2368State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS2048State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS2048State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS2048State__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS2048State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1988State__0(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19) {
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
}
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1988State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS19811_2awhile__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21) {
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
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS19811_2awhile__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1988State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22) {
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
}
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1988State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1988State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19) {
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
}
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1988State__3.prototype.$tag = 3;
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS19811_2awhile__4(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20) {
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
}
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS19811_2awhile__4.prototype.$tag = 4;
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1988State__5(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21) {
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
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1988State__5.prototype.$tag = 5;
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1988State__6(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18) {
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
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1988State__6.prototype.$tag = 6;
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1988State__7(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21) {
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
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1988State__7.prototype.$tag = 7;
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS19811_2awhile__8(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22) {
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
}
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS19811_2awhile__8.prototype.$tag = 8;
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1988State__9(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23) {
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
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1988State__9.prototype.$tag = 9;
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__10(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20) {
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
}
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__10.prototype.$tag = 10;
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS19812_2awhile__11(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20) {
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
}
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS19812_2awhile__11.prototype.$tag = 11;
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__12(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21) {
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
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__12.prototype.$tag = 12;
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__13(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18) {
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
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__13.prototype.$tag = 13;
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS19812_2awhile__14(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18) {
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
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS19812_2awhile__14.prototype.$tag = 14;
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__15(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19) {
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
}
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__15.prototype.$tag = 15;
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__16(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__16.prototype.$tag = 16;
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS19812_2awhile__17(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS19812_2awhile__17.prototype.$tag = 17;
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__18(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17) {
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
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__18.prototype.$tag = 18;
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__19(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__19.prototype.$tag = 19;
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS19812_2awhile__20(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS19812_2awhile__20.prototype.$tag = 20;
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__21(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__21.prototype.$tag = 21;
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__22(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__22.prototype.$tag = 22;
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS19812_2awhile__23(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS19812_2awhile__23.prototype.$tag = 23;
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__24(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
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
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__24.prototype.$tag = 24;
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__25(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__25.prototype.$tag = 25;
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS19812_2awhile__26(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS19812_2awhile__26.prototype.$tag = 26;
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__27(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17) {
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
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__27.prototype.$tag = 27;
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__28(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17) {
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
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__28.prototype.$tag = 28;
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__29(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17) {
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
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__29.prototype.$tag = 29;
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__30(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18) {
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
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__30.prototype.$tag = 30;
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__31(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21) {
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
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__31.prototype.$tag = 31;
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS19812_2awhile__32(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22) {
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
}
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS19812_2awhile__32.prototype.$tag = 32;
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__33(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23) {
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
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__33.prototype.$tag = 33;
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__34(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23) {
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
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__34.prototype.$tag = 34;
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS3468State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS3468State__0.prototype.$tag = 0;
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
function _M0FP36vectie14moondesk_2dweb6bridge7checked(action) {
  return _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(action, undefined);
}
function _M0FP36vectie14moondesk_2dweb6bridge7invalid(error) {
  return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie14moondesk_2dweb6bridge7InvalidE3Err(new _M0DTPC15error5Error52vectie_2fmoondesk_2dweb_2fbridge_2eInvalid_2eInvalid(error));
}
function _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS789(_state) {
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
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS789(new _M0DTP36vectie14moondesk_2dweb6bridge42_24vectie_2fmoondesk_2dweb_2fbridge_2ewaitL5StateS2008State__0(_cont_param));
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
    return _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS789(new _M0DTP36vectie14moondesk_2dweb6bridge42_24vectie_2fmoondesk_2dweb_2fbridge_2ewaitL5StateS2008State__0(_payload));
  } else {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  }
}
function _M0FP36vectie14moondesk_2dweb6bridge6reject(error) {
  return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Promise"), "reject", [error]);
}
function _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS808(_state) {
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
          const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS808(new _M0DTP36vectie14moondesk_2dweb6bridge45_24vectie_2fmoondesk_2dweb_2fbridge_2epromiseL5StateS21412_2atry_2f151(_cont_param));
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
    return _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS808(new _M0DTP36vectie14moondesk_2dweb6bridge45_24vectie_2fmoondesk_2dweb_2fbridge_2epromiseL5StateS21412_2atry_2f151(_err));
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
function _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS838(_state) {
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
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS838(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS2298State__0(_cont_param));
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
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS838(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS22912_2atry_2f186(_cont_param));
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
      return _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS838(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS2298State__0(_payload));
    }
  }
  return _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS838(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS22912_2atry_2f186(_err));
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
function _M0FP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs10initializeN16_2aasync__driverS873(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const outcome = _State_0._3;
        const v_temporary_root = _State_0._2;
        const bindings = _State_0._1;
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "rmSync"), [v_temporary_root, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "recursive", _1: true }, { _0: "force", _1: true }], 2))]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        if (outcome.$tag === 1) {
          const _Ok = outcome;
          const _x = _Ok._0;
          if (_x.$tag === 1) {
            const _Some = _x;
            const _result = _Some._0;
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
          }
        } else {
          const _Err = outcome;
          const _failure = _Err._0;
          const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_failure);
          let _tmp$3;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$3 = _ok._0;
          } else {
            return _bind$4;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$3));
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0))));
      }
      case 1: {
        const _State_1 = _state$2;
        const outcome$2 = _State_1._4;
        const v_moonclaw = _State_1._3;
        const v_temporary_root$2 = _State_1._2;
        const bindings$2 = _State_1._1;
        const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_moonclaw.val, "exitCode"), _M0FP36vectie14moondesk_2dweb6bridge11null__value);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$2)) {
          const _tmp$3 = v_moonclaw.val;
          const _p$3 = "SIGKILL";
          const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "kill", [_p$3]);
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _ok._0;
          } else {
            return _bind$4;
          }
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1668State__0(undefined, bindings$2, v_temporary_root$2, outcome$2);
          continue _L;
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1668State__0(undefined, bindings$2, v_temporary_root$2, outcome$2);
          continue _L;
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont = _State_2._7;
        const _cont = _State_2._6;
        const outcome$3 = _State_2._5;
        const v_moonclaw$2 = _State_2._4;
        const v_wait = _State_2._3;
        const v_temporary_root$3 = _State_2._2;
        const bindings$3 = _State_2._1;
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_moonclaw$2.val, () => {
          const _p$3 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_moonclaw$2.val, "exitCode"), _M0FP36vectie14moondesk_2dweb6bridge11null__value);
          return _p$3;
        }))) {
          const _tmp$3 = v_moonclaw$2.val;
          const _p$3 = "SIGTERM";
          const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "kill", [_p$3]);
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _ok._0;
          } else {
            return _bind$4;
          }
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Promise");
          const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("Promise");
          const _p$4 = (v_resolve_exit) => {
            const _tmp$6 = v_moonclaw$2.val;
            const _p$5 = "exit";
            return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "once", [_p$5, v_resolve_exit]);
          };
          const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$5, [_p$4]);
          let _tmp$6;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$6 = _ok._0;
          } else {
            return _bind$5;
          }
          const _tmp$7 = _tmp$6;
          const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_wait, [2000]);
          let _tmp$8;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$8 = _ok._0;
          } else {
            return _bind$6;
          }
          const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$4, "race", [_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$7, _tmp$8])]);
          let _tmp$9;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$9 = _ok._0;
          } else {
            return _bind$7;
          }
          const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$9, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$9 = _M0FP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs10initializeN16_2aasync__driverS873(new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1668State__1(_cont_param, bindings$3, v_temporary_root$3, v_moonclaw$2, outcome$3));
              let _tmp$10;
              if (_bind$9.$tag === 1) {
                const _ok = _bind$9;
                _tmp$10 = _ok._0;
              } else {
                const _err$2 = _bind$9;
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
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _tmp$10 = _ok._0;
          } else {
            return _bind$8;
          }
          const _tmp$11 = _tmp$10;
          if (_tmp$11.$tag === 1) {
            const _Some = _tmp$11;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1668State__1(_payload, bindings$3, v_temporary_root$3, v_moonclaw$2, outcome$3);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1668State__0(undefined, bindings$3, v_temporary_root$3, outcome$3);
          continue _L;
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$2 = _State_3._8;
        const _cont$2 = _State_3._7;
        const outcome$4 = _State_3._6;
        const v_moondesk = _State_3._5;
        const v_moonclaw$3 = _State_3._4;
        const v_wait$2 = _State_3._3;
        const v_temporary_root$4 = _State_3._2;
        const bindings$4 = _State_3._1;
        const _p$3 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_moondesk.val, "exitCode"), _M0FP36vectie14moondesk_2dweb6bridge11null__value);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$3)) {
          const _tmp$3 = v_moondesk.val;
          const _p$4 = "SIGKILL";
          const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "kill", [_p$4]);
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _ok._0;
          } else {
            return _bind$4;
          }
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1668State__2(undefined, bindings$4, v_temporary_root$4, v_wait$2, v_moonclaw$3, outcome$4, _cont$2, _err_cont$2);
          continue _L;
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1668State__2(undefined, bindings$4, v_temporary_root$4, v_wait$2, v_moonclaw$3, outcome$4, _cont$2, _err_cont$2);
          continue _L;
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$3 = _State_4._8;
        const _cont$3 = _State_4._7;
        const outcome$5 = _State_4._6;
        const v_moondesk$2 = _State_4._5;
        const v_moonclaw$4 = _State_4._4;
        const v_wait$3 = _State_4._3;
        const v_temporary_root$5 = _State_4._2;
        const bindings$5 = _State_4._1;
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_moondesk$2.val, () => {
          const _p$4 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_moondesk$2.val, "exitCode"), _M0FP36vectie14moondesk_2dweb6bridge11null__value);
          return _p$4;
        }))) {
          const _tmp$3 = v_moondesk$2.val;
          const _p$4 = "SIGTERM";
          const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "kill", [_p$4]);
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _ok._0;
          } else {
            return _bind$4;
          }
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Promise");
          const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("Promise");
          const _p$5 = (v_resolve_exit) => {
            const _tmp$6 = v_moondesk$2.val;
            const _p$6 = "exit";
            return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "once", [_p$6, v_resolve_exit]);
          };
          const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$5, [_p$5]);
          let _tmp$6;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$6 = _ok._0;
          } else {
            return _bind$5;
          }
          const _tmp$7 = _tmp$6;
          const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_wait$3, [2000]);
          let _tmp$8;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$8 = _ok._0;
          } else {
            return _bind$6;
          }
          const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$4, "race", [_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$7, _tmp$8])]);
          let _tmp$9;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$9 = _ok._0;
          } else {
            return _bind$7;
          }
          const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$9, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$9 = _M0FP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs10initializeN16_2aasync__driverS873(new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1668State__3(_cont_param, bindings$5, v_temporary_root$5, v_wait$3, v_moonclaw$4, v_moondesk$2, outcome$5, _cont$3, _err_cont$3));
              let _tmp$10;
              if (_bind$9.$tag === 1) {
                const _ok = _bind$9;
                _tmp$10 = _ok._0;
              } else {
                const _err$2 = _bind$9;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$11 = _tmp$10;
              if (_tmp$11.$tag === 1) {
                const _Some = _tmp$11;
                const _payload = _Some._0;
                _cont$3(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$3(_err);
          }, _err_cont$3);
          let _tmp$10;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _tmp$10 = _ok._0;
          } else {
            return _bind$8;
          }
          const _tmp$11 = _tmp$10;
          if (_tmp$11.$tag === 1) {
            const _Some = _tmp$11;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1668State__3(_payload, bindings$5, v_temporary_root$5, v_wait$3, v_moonclaw$4, v_moondesk$2, outcome$5, _cont$3, _err_cont$3);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1668State__2(undefined, bindings$5, v_temporary_root$5, v_wait$3, v_moonclaw$4, outcome$5, _cont$3, _err_cont$3);
          continue _L;
        }
      }
      case 5: {
        const _State_5 = _state$2;
        const _err_cont$4 = _State_5._8;
        const _cont$4 = _State_5._7;
        const outcome$6 = _State_5._6;
        const v_moondesk$3 = _State_5._5;
        const v_moonclaw$5 = _State_5._4;
        const v_wait$4 = _State_5._3;
        const v_temporary_root$6 = _State_5._2;
        const bindings$6 = _State_5._1;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1668State__4(undefined, bindings$6, v_temporary_root$6, v_wait$4, v_moonclaw$5, v_moondesk$3, outcome$6, _cont$4, _err_cont$4);
        continue _L;
      }
      default: {
        const _State_6 = _state$2;
        const _err_cont$5 = _State_6._9;
        const _cont$5 = _State_6._8;
        const v_moondesk$4 = _State_6._7;
        const v_moonclaw$6 = _State_6._6;
        const v_wait$5 = _State_6._5;
        const v_moon_gate = _State_6._4;
        const v_temporary_root$7 = _State_6._3;
        const v_close = _State_6._2;
        const bindings$7 = _State_6._1;
        const _cont_param = _State_6._0;
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_moon_gate, "listening"))) {
          const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_close.val, [v_moon_gate]);
          let _tmp$3;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$3 = _ok._0;
          } else {
            return _bind$4;
          }
          const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$3, (_cont_param$2) => {
            let _err;
            _L$2: {
              const _bind$6 = _M0FP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs10initializeN16_2aasync__driverS873(new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1668State__5(_cont_param$2, bindings$7, v_temporary_root$7, v_wait$5, v_moonclaw$6, v_moondesk$4, _cont_param, _cont$5, _err_cont$5));
              let _tmp$4;
              if (_bind$6.$tag === 1) {
                const _ok = _bind$6;
                _tmp$4 = _ok._0;
              } else {
                const _err$2 = _bind$6;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$5 = _tmp$4;
              if (_tmp$5.$tag === 1) {
                const _Some = _tmp$5;
                const _payload = _Some._0;
                _cont$5(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$5(_err);
          }, _err_cont$5);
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
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1668State__5(_payload, bindings$7, v_temporary_root$7, v_wait$5, v_moonclaw$6, v_moondesk$4, _cont_param, _cont$5, _err_cont$5);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1668State__4(undefined, bindings$7, v_temporary_root$7, v_wait$5, v_moonclaw$6, v_moondesk$4, _cont_param, _cont$5, _err_cont$5);
          continue _L;
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs10initializeN16_2aasync__driverS874(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_port = _State_0._1;
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(v_port));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._4;
      const _cont = _State_1._3;
      const v_server = _State_1._2;
      const v_close = _State_1._1;
      const _cont_param = _State_1._0;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_close.val, [v_server]);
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
          const _bind$5 = _M0FP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs10initializeN16_2aasync__driverS874(new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1708State__0(_cont_param$2, _cont_param));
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
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1708State__0(_payload, _cont_param);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs10initializeN16_2aasync__driverS875(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_response = _State_0._3;
      const v_started = _State_0._2;
      const bindings = _State_0._1;
      const _cont_param = _State_0._0;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "performance"), "now", []);
      let _tmp$3;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge6number(_tmp$3) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_started);
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "elapsed", _1: _p$2 }, { _0: "response", _1: v_response }, { _0: "payload", _1: _cont_param }], 3))));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._4;
      const _cont = _State_1._3;
      const v_started = _State_1._2;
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
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$3, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$5 = _M0FP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs10initializeN16_2aasync__driverS875(new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS2368State__0(_cont_param$2, bindings, v_started, _cont_param));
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
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS2368State__0(_payload, bindings, v_started, _cont_param);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs10initializeN16_2aasync__driverS876(_state) {
  const _State_0 = _state;
  const v_moondesk_healthy = _State_0._1;
  const _cont_param = _State_0._0;
  v_moondesk_healthy.val = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "ok");
  v_moondesk_healthy.val;
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs10initializeN16_2aasync__driverS877(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_response = _State_0._3;
      const v_started = _State_0._2;
      const bindings = _State_0._1;
      const _cont_param = _State_0._0;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "performance"), "now", []);
      let _tmp$3;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge6number(_tmp$3) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_started);
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "elapsed", _1: _p$2 }, { _0: "response", _1: v_response }, { _0: "payload", _1: _cont_param }], 3))));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._4;
      const _cont = _State_1._3;
      const v_started = _State_1._2;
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
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$3, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$5 = _M0FP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs10initializeN16_2aasync__driverS877(new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS2048State__0(_cont_param$2, bindings, v_started, _cont_param));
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
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS2048State__0(_payload, bindings, v_started, _cont_param);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs10initializeN16_2aasync__driverS878(_cont, _state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_desk_unavailable_started = _State_0._19;
        const v_desk_unavailable = _State_0._18;
        const v_unavailable_elapsed = _State_0._17;
        const v_unavailable = _State_0._16;
        const v_invalid_auth_elapsed = _State_0._15;
        const v_invalid_auth = _State_0._14;
        const v_desk_concurrent_elapsed = _State_0._13;
        const v_desk_concurrent = _State_0._12;
        const v_desk_sequential_elapsed = _State_0._11;
        const v_desk_sequential = _State_0._10;
        const v_concurrent_elapsed = _State_0._9;
        const v_concurrent = _State_0._8;
        const v_sequential_elapsed = _State_0._7;
        const v_sequential = _State_0._6;
        const v_summary = _State_0._5;
        const v_moon_gate_requests = _State_0._4;
        const v_moondesk_bin = _State_0._3;
        const v_moonclaw_bin = _State_0._2;
        const bindings = _State_0._1;
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "performance"), "now", []);
        let _tmp$3;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge6number(_tmp$3) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_desk_unavailable_started);
        const v_desk_unavailable_elapsed = _p$2;
        const _p$3 = "sequential-live-route";
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_summary, [_p$3, v_sequential, v_sequential_elapsed]);
        let _tmp$4;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$4 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$5 = _tmp$4;
        const _p$4 = "concurrent-live-route";
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_summary, [_p$4, v_concurrent, v_concurrent_elapsed]);
        let _tmp$6;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$6 = _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$7 = _tmp$6;
        const _p$5 = "moondesk-sequential-live-route";
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_summary, [_p$5, v_desk_sequential, v_desk_sequential_elapsed]);
        let _tmp$8;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$8 = _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$9 = _tmp$8;
        const _p$6 = "moondesk-concurrent-live-route";
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_summary, [_p$6, v_desk_concurrent, v_desk_concurrent_elapsed]);
        let _tmp$10;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$10 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$11 = _tmp$10;
        const _p$7 = "invalid-control-token";
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_summary, [_p$7, v_invalid_auth, v_invalid_auth_elapsed]);
        let _tmp$12;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$12 = _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$13 = _tmp$12;
        const _p$8 = "moongate-unavailable";
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_summary, [_p$8, v_unavailable, v_unavailable_elapsed]);
        let _tmp$14;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$14 = _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$15 = _tmp$14;
        const _p$9 = "moondesk-moongate-unavailable";
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_summary, [_p$9, v_desk_unavailable, v_desk_unavailable_elapsed]);
        let _tmp$16;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$16 = _ok._0;
        } else {
          return _bind$10;
        }
        const v_cases = _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$5, _tmp$7, _tmp$9, _tmp$11, _tmp$13, _tmp$15, _tmp$16]);
        const v_limits = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "sequential_live_route_p95_ms", _1: 10 }, { _0: "concurrent_live_route_p95_ms", _1: 50 }, { _0: "moondesk_sequential_live_route_p95_ms", _1: 25 }, { _0: "moondesk_concurrent_live_route_p95_ms", _1: 100 }, { _0: "invalid_control_token_p95_ms", _1: 10 }, { _0: "moongate_unavailable_p95_ms", _1: 1000 }, { _0: "moondesk_moongate_unavailable_p95_ms", _1: 1200 }], 7));
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_cases]);
        let v_benchmark_evidence;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          v_benchmark_evidence = _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_cases, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "p95_ms"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_limits, "sequential_live_route_p95_ms"), "<=");
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$17, "ok", [_p$10, v_benchmark_evidence]);
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_cases, _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "p95_ms"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_limits, "concurrent_live_route_p95_ms"), "<=");
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$18, "ok", [_p$11, v_benchmark_evidence]);
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _ok._0;
        } else {
          return _bind$13;
        }
        const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$12 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_cases, _M0FP36vectie14moondesk_2dweb6bridge4text(2)), "p95_ms"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_limits, "moondesk_sequential_live_route_p95_ms"), "<=");
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$19, "ok", [_p$12, v_benchmark_evidence]);
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _ok._0;
        } else {
          return _bind$14;
        }
        const _tmp$20 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$13 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_cases, _M0FP36vectie14moondesk_2dweb6bridge4text(3)), "p95_ms"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_limits, "moondesk_concurrent_live_route_p95_ms"), "<=");
        const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$20, "ok", [_p$13, v_benchmark_evidence]);
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _ok._0;
        } else {
          return _bind$15;
        }
        const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_cases, _M0FP36vectie14moondesk_2dweb6bridge4text(4)), "p95_ms"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_limits, "invalid_control_token_p95_ms"), "<=");
        const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$21, "ok", [_p$14, v_benchmark_evidence]);
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _ok._0;
        } else {
          return _bind$16;
        }
        const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_cases, _M0FP36vectie14moondesk_2dweb6bridge4text(5)), "p95_ms"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_limits, "moongate_unavailable_p95_ms"), "<=");
        const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$22, "ok", [_p$15, v_benchmark_evidence]);
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _ok._0;
        } else {
          return _bind$17;
        }
        const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "assert");
        const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_cases, _M0FP36vectie14moondesk_2dweb6bridge4text(6)), "p95_ms"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_limits, "moondesk_moongate_unavailable_p95_ms"), "<=");
        const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$23, "ok", [_p$16, v_benchmark_evidence]);
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _ok._0;
        } else {
          return _bind$18;
        }
        const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge6global("console");
        const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
        const _p$17 = "moondesk.routing-benchmark.v1";
        const _tmp$26 = { _0: "contract", _1: _p$17 };
        const _tmp$27 = { _0: "moondesk_binary", _1: v_moondesk_bin };
        const _tmp$28 = { _0: "moonclaw_binary", _1: v_moonclaw_bin };
        const _p$18 = "moondesk";
        const _p$19 = "moonclaw";
        const _p$20 = "moongate";
        const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$25, "stringify", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$26, _tmp$27, _tmp$28, { _0: "traffic_path", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_p$18, _p$19, _p$20]) }, { _0: "correctness", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "authenticated_instance_binding", _1: true }, { _0: "direct_provider_models_exposed", _1: false }, { _0: "invalid_auth_rejected", _1: true }, { _0: "moongate_failure_closed", _1: true }], 4)) }, { _0: "moonGate_requests", _1: v_moon_gate_requests.val }, { _0: "limits", _1: v_limits }, { _0: "cases", _1: v_cases }], 8))]);
        let _tmp$29;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _tmp$29 = _ok._0;
        } else {
          return _bind$19;
        }
        const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$24, "log", [_tmp$29]);
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _ok._0;
        } else {
          return _bind$20;
        }
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
      case 1: {
        const _$42$while_1 = _state$2;
        const _err_cont = _$42$while_1._21;
        const v_index = _$42$while_1._20;
        const v_desk_unavailable_started$2 = _$42$while_1._19;
        const v_desk_unavailable$2 = _$42$while_1._18;
        const v_unavailable_elapsed$2 = _$42$while_1._17;
        const v_unavailable$2 = _$42$while_1._16;
        const v_invalid_auth_elapsed$2 = _$42$while_1._15;
        const v_invalid_auth$2 = _$42$while_1._14;
        const v_desk_concurrent_elapsed$2 = _$42$while_1._13;
        const v_desk_concurrent$2 = _$42$while_1._12;
        const v_desk_sequential_elapsed$2 = _$42$while_1._11;
        const v_desk_sequential$2 = _$42$while_1._10;
        const v_concurrent_elapsed$2 = _$42$while_1._9;
        const v_concurrent$2 = _$42$while_1._8;
        const v_sequential_elapsed$2 = _$42$while_1._7;
        const v_sequential$2 = _$42$while_1._6;
        const v_desk_probe = _$42$while_1._5;
        const v_summary$2 = _$42$while_1._4;
        const v_moon_gate_requests$2 = _$42$while_1._3;
        const v_moondesk_bin$2 = _$42$while_1._2;
        const v_moonclaw_bin$2 = _$42$while_1._1;
        const bindings$2 = _$42$while_1._0;
        const _p$21 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_index.val, 10, "<");
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$21)) {
          const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_desk_probe, []);
          let _tmp$30;
          if (_bind$21.$tag === 1) {
            const _ok = _bind$21;
            _tmp$30 = _ok._0;
          } else {
            return _bind$21;
          }
          const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$30, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$23 = _M0FP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs10initializeN16_2aasync__driverS878(_cont, new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1988State__2(_cont_param, bindings$2, v_moonclaw_bin$2, v_moondesk_bin$2, v_moon_gate_requests$2, v_summary$2, v_desk_probe, v_sequential$2, v_sequential_elapsed$2, v_concurrent$2, v_concurrent_elapsed$2, v_desk_sequential$2, v_desk_sequential_elapsed$2, v_desk_concurrent$2, v_desk_concurrent_elapsed$2, v_invalid_auth$2, v_invalid_auth_elapsed$2, v_unavailable$2, v_unavailable_elapsed$2, v_desk_unavailable$2, v_desk_unavailable_started$2, v_index, _err_cont));
              let _bind$24;
              if (_bind$23.$tag === 1) {
                const _ok = _bind$23;
                _bind$24 = _ok._0;
              } else {
                const _err$2 = _bind$23;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$24 === undefined) {
                return;
              } else {
                const _Some = _bind$24;
                const _payload = _Some;
                _cont(_payload);
                return;
              }
            }
            _err_cont(_err);
          }, _err_cont);
          let _tmp$31;
          if (_bind$22.$tag === 1) {
            const _ok = _bind$22;
            _tmp$31 = _ok._0;
          } else {
            return _bind$22;
          }
          const _tmp$32 = _tmp$31;
          if (_tmp$32.$tag === 1) {
            const _Some = _tmp$32;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1988State__2(_payload, bindings$2, v_moonclaw_bin$2, v_moondesk_bin$2, v_moon_gate_requests$2, v_summary$2, v_desk_probe, v_sequential$2, v_sequential_elapsed$2, v_concurrent$2, v_concurrent_elapsed$2, v_desk_sequential$2, v_desk_sequential_elapsed$2, v_desk_concurrent$2, v_desk_concurrent_elapsed$2, v_invalid_auth$2, v_invalid_auth_elapsed$2, v_unavailable$2, v_unavailable_elapsed$2, v_desk_unavailable$2, v_desk_unavailable_started$2, v_index, _err_cont);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1988State__0(undefined, bindings$2, v_moonclaw_bin$2, v_moondesk_bin$2, v_moon_gate_requests$2, v_summary$2, v_sequential$2, v_sequential_elapsed$2, v_concurrent$2, v_concurrent_elapsed$2, v_desk_sequential$2, v_desk_sequential_elapsed$2, v_desk_concurrent$2, v_desk_concurrent_elapsed$2, v_invalid_auth$2, v_invalid_auth_elapsed$2, v_unavailable$2, v_unavailable_elapsed$2, v_desk_unavailable$2, v_desk_unavailable_started$2);
          continue _L;
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._22;
        const v_index$2 = _State_2._21;
        const v_desk_unavailable_started$3 = _State_2._20;
        const v_desk_unavailable$3 = _State_2._19;
        const v_unavailable_elapsed$3 = _State_2._18;
        const v_unavailable$3 = _State_2._17;
        const v_invalid_auth_elapsed$3 = _State_2._16;
        const v_invalid_auth$3 = _State_2._15;
        const v_desk_concurrent_elapsed$3 = _State_2._14;
        const v_desk_concurrent$3 = _State_2._13;
        const v_desk_sequential_elapsed$3 = _State_2._12;
        const v_desk_sequential$3 = _State_2._11;
        const v_concurrent_elapsed$3 = _State_2._10;
        const v_concurrent$3 = _State_2._9;
        const v_sequential_elapsed$3 = _State_2._8;
        const v_sequential$3 = _State_2._7;
        const v_desk_probe$2 = _State_2._6;
        const v_summary$3 = _State_2._5;
        const v_moon_gate_requests$3 = _State_2._4;
        const v_moondesk_bin$3 = _State_2._3;
        const v_moonclaw_bin$3 = _State_2._2;
        const bindings$3 = _State_2._1;
        const _cont_param = _State_2._0;
        const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "response"), "status"), 200]);
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _ok._0;
        } else {
          return _bind$21;
        }
        const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "payload"), "ok"), false]);
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _ok._0;
        } else {
          return _bind$22;
        }
        const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$3, "assert"), "deepEqual", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "payload"), "models"), _M0FP36vectie14moondesk_2dweb6bridge4list([])]);
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _ok._0;
        } else {
          return _bind$23;
        }
        const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_desk_unavailable$3, "push", [_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "elapsed")]);
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _ok._0;
        } else {
          return _bind$24;
        }
        v_index$2.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index$2.val, 1);
        v_index$2.val;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS19811_2awhile__1(bindings$3, v_moonclaw_bin$3, v_moondesk_bin$3, v_moon_gate_requests$3, v_summary$3, v_desk_probe$2, v_sequential$3, v_sequential_elapsed$3, v_concurrent$3, v_concurrent_elapsed$3, v_desk_sequential$3, v_desk_sequential_elapsed$3, v_desk_concurrent$3, v_desk_concurrent_elapsed$3, v_invalid_auth$3, v_invalid_auth_elapsed$3, v_unavailable$3, v_unavailable_elapsed$3, v_desk_unavailable$3, v_desk_unavailable_started$3, v_index$2, _err_cont$2);
        continue _L;
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._19;
        const v_unavailable_started = _State_3._18;
        const v_unavailable$4 = _State_3._17;
        const v_invalid_auth_elapsed$4 = _State_3._16;
        const v_invalid_auth$4 = _State_3._15;
        const v_desk_concurrent_elapsed$4 = _State_3._14;
        const v_desk_concurrent$4 = _State_3._13;
        const v_desk_sequential_elapsed$4 = _State_3._12;
        const v_desk_sequential$4 = _State_3._11;
        const v_concurrent_elapsed$4 = _State_3._10;
        const v_concurrent$4 = _State_3._9;
        const v_sequential_elapsed$4 = _State_3._8;
        const v_sequential$4 = _State_3._7;
        const v_desk_probe$3 = _State_3._6;
        const v_summary$4 = _State_3._5;
        const v_moon_gate_requests$4 = _State_3._4;
        const v_moondesk_bin$4 = _State_3._3;
        const v_moonclaw_bin$4 = _State_3._2;
        const bindings$4 = _State_3._1;
        const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "performance"), "now", []);
        let _tmp$30;
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _tmp$30 = _ok._0;
        } else {
          return _bind$25;
        }
        const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge6number(_tmp$30) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_unavailable_started);
        const v_unavailable_elapsed$4 = _p$22;
        const v_desk_unavailable$4 = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
        const _bind$26 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$4, "performance"), "now", []);
        let v_desk_unavailable_started$4;
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          v_desk_unavailable_started$4 = _ok._0;
        } else {
          return _bind$26;
        }
        const v_index$3 = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS19811_2awhile__1(bindings$4, v_moonclaw_bin$4, v_moondesk_bin$4, v_moon_gate_requests$4, v_summary$4, v_desk_probe$3, v_sequential$4, v_sequential_elapsed$4, v_concurrent$4, v_concurrent_elapsed$4, v_desk_sequential$4, v_desk_sequential_elapsed$4, v_desk_concurrent$4, v_desk_concurrent_elapsed$4, v_invalid_auth$4, v_invalid_auth_elapsed$4, v_unavailable$4, v_unavailable_elapsed$4, v_desk_unavailable$4, v_desk_unavailable_started$4, v_index$3, _err_cont$3);
        continue _L;
      }
      case 4: {
        const _$42$while_4 = _state$2;
        const _err_cont$4 = _$42$while_4._20;
        const v_index$4 = _$42$while_4._19;
        const v_unavailable_started$2 = _$42$while_4._18;
        const v_unavailable$5 = _$42$while_4._17;
        const v_invalid_auth_elapsed$5 = _$42$while_4._16;
        const v_invalid_auth$5 = _$42$while_4._15;
        const v_desk_concurrent_elapsed$5 = _$42$while_4._14;
        const v_desk_concurrent$5 = _$42$while_4._13;
        const v_desk_sequential_elapsed$5 = _$42$while_4._12;
        const v_desk_sequential$5 = _$42$while_4._11;
        const v_concurrent_elapsed$5 = _$42$while_4._10;
        const v_concurrent$5 = _$42$while_4._9;
        const v_sequential_elapsed$5 = _$42$while_4._8;
        const v_sequential$5 = _$42$while_4._7;
        const v_desk_probe$4 = _$42$while_4._6;
        const v_probe = _$42$while_4._5;
        const v_summary$5 = _$42$while_4._4;
        const v_moon_gate_requests$5 = _$42$while_4._3;
        const v_moondesk_bin$5 = _$42$while_4._2;
        const v_moonclaw_bin$5 = _$42$while_4._1;
        const bindings$5 = _$42$while_4._0;
        const _p$23 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_index$4.val, 30, "<");
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$23)) {
          const _bind$27 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_probe, []);
          let _tmp$31;
          if (_bind$27.$tag === 1) {
            const _ok = _bind$27;
            _tmp$31 = _ok._0;
          } else {
            return _bind$27;
          }
          const _bind$28 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$31, (_cont_param$2) => {
            let _err;
            _L$2: {
              const _bind$29 = _M0FP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs10initializeN16_2aasync__driverS878(_cont, new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1988State__5(_cont_param$2, bindings$5, v_moonclaw_bin$5, v_moondesk_bin$5, v_moon_gate_requests$5, v_summary$5, v_probe, v_desk_probe$4, v_sequential$5, v_sequential_elapsed$5, v_concurrent$5, v_concurrent_elapsed$5, v_desk_sequential$5, v_desk_sequential_elapsed$5, v_desk_concurrent$5, v_desk_concurrent_elapsed$5, v_invalid_auth$5, v_invalid_auth_elapsed$5, v_unavailable$5, v_unavailable_started$2, v_index$4, _err_cont$4));
              let _bind$30;
              if (_bind$29.$tag === 1) {
                const _ok = _bind$29;
                _bind$30 = _ok._0;
              } else {
                const _err$2 = _bind$29;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$30 === undefined) {
                return;
              } else {
                const _Some = _bind$30;
                const _payload = _Some;
                _cont(_payload);
                return;
              }
            }
            _err_cont$4(_err);
          }, _err_cont$4);
          let _tmp$32;
          if (_bind$28.$tag === 1) {
            const _ok = _bind$28;
            _tmp$32 = _ok._0;
          } else {
            return _bind$28;
          }
          const _tmp$33 = _tmp$32;
          if (_tmp$33.$tag === 1) {
            const _Some = _tmp$33;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1988State__5(_payload, bindings$5, v_moonclaw_bin$5, v_moondesk_bin$5, v_moon_gate_requests$5, v_summary$5, v_probe, v_desk_probe$4, v_sequential$5, v_sequential_elapsed$5, v_concurrent$5, v_concurrent_elapsed$5, v_desk_sequential$5, v_desk_sequential_elapsed$5, v_desk_concurrent$5, v_desk_concurrent_elapsed$5, v_invalid_auth$5, v_invalid_auth_elapsed$5, v_unavailable$5, v_unavailable_started$2, v_index$4, _err_cont$4);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1988State__3(undefined, bindings$5, v_moonclaw_bin$5, v_moondesk_bin$5, v_moon_gate_requests$5, v_summary$5, v_desk_probe$4, v_sequential$5, v_sequential_elapsed$5, v_concurrent$5, v_concurrent_elapsed$5, v_desk_sequential$5, v_desk_sequential_elapsed$5, v_desk_concurrent$5, v_desk_concurrent_elapsed$5, v_invalid_auth$5, v_invalid_auth_elapsed$5, v_unavailable$5, v_unavailable_started$2, _err_cont$4);
          continue _L;
        }
      }
      case 5: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._21;
        const v_index$5 = _State_5._20;
        const v_unavailable_started$3 = _State_5._19;
        const v_unavailable$6 = _State_5._18;
        const v_invalid_auth_elapsed$6 = _State_5._17;
        const v_invalid_auth$6 = _State_5._16;
        const v_desk_concurrent_elapsed$6 = _State_5._15;
        const v_desk_concurrent$6 = _State_5._14;
        const v_desk_sequential_elapsed$6 = _State_5._13;
        const v_desk_sequential$6 = _State_5._12;
        const v_concurrent_elapsed$6 = _State_5._11;
        const v_concurrent$6 = _State_5._10;
        const v_sequential_elapsed$6 = _State_5._9;
        const v_sequential$6 = _State_5._8;
        const v_desk_probe$5 = _State_5._7;
        const v_probe$2 = _State_5._6;
        const v_summary$6 = _State_5._5;
        const v_moon_gate_requests$6 = _State_5._4;
        const v_moondesk_bin$6 = _State_5._3;
        const v_moonclaw_bin$6 = _State_5._2;
        const bindings$6 = _State_5._1;
        const _cont_param$2 = _State_5._0;
        const _bind$27 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$6, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$2, "response"), "status"), 200]);
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          _ok._0;
        } else {
          return _bind$27;
        }
        const _bind$28 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$6, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$2, "payload"), "ready"), false]);
        if (_bind$28.$tag === 1) {
          const _ok = _bind$28;
          _ok._0;
        } else {
          return _bind$28;
        }
        const _tmp$31 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$6, "assert");
        const _tmp$32 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$2, "payload"), "default_model");
        const _p$24 = "";
        const _bind$29 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$31, "equal", [_tmp$32, _p$24]);
        if (_bind$29.$tag === 1) {
          const _ok = _bind$29;
          _ok._0;
        } else {
          return _bind$29;
        }
        const _bind$30 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_unavailable$6, "push", [_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$2, "elapsed")]);
        if (_bind$30.$tag === 1) {
          const _ok = _bind$30;
          _ok._0;
        } else {
          return _bind$30;
        }
        v_index$5.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index$5.val, 1);
        v_index$5.val;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS19811_2awhile__4(bindings$6, v_moonclaw_bin$6, v_moondesk_bin$6, v_moon_gate_requests$6, v_summary$6, v_probe$2, v_desk_probe$5, v_sequential$6, v_sequential_elapsed$6, v_concurrent$6, v_concurrent_elapsed$6, v_desk_sequential$6, v_desk_sequential_elapsed$6, v_desk_concurrent$6, v_desk_concurrent_elapsed$6, v_invalid_auth$6, v_invalid_auth_elapsed$6, v_unavailable$6, v_unavailable_started$3, v_index$5, _err_cont$5);
        continue _L;
      }
      case 6: {
        const _State_6 = _state$2;
        const _err_cont$6 = _State_6._18;
        const v_invalid_auth_elapsed$7 = _State_6._17;
        const v_invalid_auth$7 = _State_6._16;
        const v_desk_concurrent_elapsed$7 = _State_6._15;
        const v_desk_concurrent$7 = _State_6._14;
        const v_desk_sequential_elapsed$7 = _State_6._13;
        const v_desk_sequential$7 = _State_6._12;
        const v_concurrent_elapsed$7 = _State_6._11;
        const v_concurrent$7 = _State_6._10;
        const v_sequential_elapsed$7 = _State_6._9;
        const v_sequential$7 = _State_6._8;
        const v_desk_probe$6 = _State_6._7;
        const v_probe$3 = _State_6._6;
        const v_summary$7 = _State_6._5;
        const v_moon_gate_requests$7 = _State_6._4;
        const v_moondesk_bin$7 = _State_6._3;
        const v_moonclaw_bin$7 = _State_6._2;
        const bindings$7 = _State_6._1;
        const v_unavailable$7 = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
        const _bind$31 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$7, "performance"), "now", []);
        let v_unavailable_started$4;
        if (_bind$31.$tag === 1) {
          const _ok = _bind$31;
          v_unavailable_started$4 = _ok._0;
        } else {
          return _bind$31;
        }
        const v_index$6 = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS19811_2awhile__4(bindings$7, v_moonclaw_bin$7, v_moondesk_bin$7, v_moon_gate_requests$7, v_summary$7, v_probe$3, v_desk_probe$6, v_sequential$7, v_sequential_elapsed$7, v_concurrent$7, v_concurrent_elapsed$7, v_desk_sequential$7, v_desk_sequential_elapsed$7, v_desk_concurrent$7, v_desk_concurrent_elapsed$7, v_invalid_auth$7, v_invalid_auth_elapsed$7, v_unavailable$7, v_unavailable_started$4, v_index$6, _err_cont$6);
        continue _L;
      }
      case 7: {
        const _State_7 = _state$2;
        const _err_cont$7 = _State_7._21;
        const _cont$2 = _State_7._20;
        const v_invalid_auth_started = _State_7._19;
        const v_invalid_auth$8 = _State_7._18;
        const v_desk_concurrent_elapsed$8 = _State_7._17;
        const v_desk_concurrent$8 = _State_7._16;
        const v_desk_sequential_elapsed$8 = _State_7._15;
        const v_desk_sequential$8 = _State_7._14;
        const v_concurrent_elapsed$8 = _State_7._13;
        const v_concurrent$8 = _State_7._12;
        const v_sequential_elapsed$8 = _State_7._11;
        const v_sequential$8 = _State_7._10;
        const v_desk_probe$7 = _State_7._9;
        const v_probe$4 = _State_7._8;
        const v_summary$8 = _State_7._7;
        const v_moon_gate = _State_7._6;
        const v_moon_gate_requests$8 = _State_7._5;
        const v_moondesk_bin$8 = _State_7._4;
        const v_moonclaw_bin$8 = _State_7._3;
        const v_close = _State_7._2;
        const bindings$8 = _State_7._1;
        const _bind$32 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$8, "performance"), "now", []);
        let _tmp$33;
        if (_bind$32.$tag === 1) {
          const _ok = _bind$32;
          _tmp$33 = _ok._0;
        } else {
          return _bind$32;
        }
        const _p$25 = _M0FP36vectie14moondesk_2dweb6bridge6number(_tmp$33) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_invalid_auth_started);
        const v_invalid_auth_elapsed$8 = _p$25;
        const _bind$33 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_close.val, [v_moon_gate]);
        let _tmp$34;
        if (_bind$33.$tag === 1) {
          const _ok = _bind$33;
          _tmp$34 = _ok._0;
        } else {
          return _bind$33;
        }
        const _bind$34 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$34, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$35 = _M0FP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs10initializeN16_2aasync__driverS878(_cont, new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1988State__6(_cont_param$3, bindings$8, v_moonclaw_bin$8, v_moondesk_bin$8, v_moon_gate_requests$8, v_summary$8, v_probe$4, v_desk_probe$7, v_sequential$8, v_sequential_elapsed$8, v_concurrent$8, v_concurrent_elapsed$8, v_desk_sequential$8, v_desk_sequential_elapsed$8, v_desk_concurrent$8, v_desk_concurrent_elapsed$8, v_invalid_auth$8, v_invalid_auth_elapsed$8, _err_cont$7));
            let _bind$36;
            if (_bind$35.$tag === 1) {
              const _ok = _bind$35;
              _bind$36 = _ok._0;
            } else {
              const _err$2 = _bind$35;
              _err = _err$2._0;
              break _L$2;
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
          _err_cont$7(_err);
        }, _err_cont$7);
        let _tmp$35;
        if (_bind$34.$tag === 1) {
          const _ok = _bind$34;
          _tmp$35 = _ok._0;
        } else {
          return _bind$34;
        }
        const _tmp$36 = _tmp$35;
        if (_tmp$36.$tag === 1) {
          const _Some = _tmp$36;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1988State__6(_payload, bindings$8, v_moonclaw_bin$8, v_moondesk_bin$8, v_moon_gate_requests$8, v_summary$8, v_probe$4, v_desk_probe$7, v_sequential$8, v_sequential_elapsed$8, v_concurrent$8, v_concurrent_elapsed$8, v_desk_sequential$8, v_desk_sequential_elapsed$8, v_desk_concurrent$8, v_desk_concurrent_elapsed$8, v_invalid_auth$8, v_invalid_auth_elapsed$8, _err_cont$7);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 8: {
        const _$42$while_8 = _state$2;
        const _err_cont$8 = _$42$while_8._22;
        const _cont$3 = _$42$while_8._21;
        const v_index$7 = _$42$while_8._20;
        const v_invalid_auth_started$2 = _$42$while_8._19;
        const v_invalid_auth$9 = _$42$while_8._18;
        const v_desk_concurrent_elapsed$9 = _$42$while_8._17;
        const v_desk_concurrent$9 = _$42$while_8._16;
        const v_desk_sequential_elapsed$9 = _$42$while_8._15;
        const v_desk_sequential$9 = _$42$while_8._14;
        const v_concurrent_elapsed$9 = _$42$while_8._13;
        const v_concurrent$9 = _$42$while_8._12;
        const v_sequential_elapsed$9 = _$42$while_8._11;
        const v_sequential$9 = _$42$while_8._10;
        const v_desk_probe$8 = _$42$while_8._9;
        const v_probe$5 = _$42$while_8._8;
        const v_summary$9 = _$42$while_8._7;
        const v_moon_gate$2 = _$42$while_8._6;
        const v_moon_gate_requests$9 = _$42$while_8._5;
        const v_instance_id = _$42$while_8._4;
        const v_moondesk_bin$9 = _$42$while_8._3;
        const v_moonclaw_bin$9 = _$42$while_8._2;
        const v_close$2 = _$42$while_8._1;
        const bindings$9 = _$42$while_8._0;
        const _p$26 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_index$7.val, 50, "<");
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$26)) {
          const _p$27 = "b";
          const _bind$35 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_p$27, "repeat", [64]);
          let _tmp$37;
          if (_bind$35.$tag === 1) {
            const _ok = _bind$35;
            _tmp$37 = _ok._0;
          } else {
            return _bind$35;
          }
          const _bind$36 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_probe$5, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "x-moonclaw-execution-token", _1: _tmp$37 }, { _0: "x-moonclaw-instance-id", _1: v_instance_id }], 2))]);
          let _tmp$38;
          if (_bind$36.$tag === 1) {
            const _ok = _bind$36;
            _tmp$38 = _ok._0;
          } else {
            return _bind$36;
          }
          const _bind$37 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$38, (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$38 = _M0FP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs10initializeN16_2aasync__driverS878(_cont, new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1988State__9(_cont_param$3, bindings$9, v_close$2, v_moonclaw_bin$9, v_moondesk_bin$9, v_instance_id, v_moon_gate_requests$9, v_moon_gate$2, v_summary$9, v_probe$5, v_desk_probe$8, v_sequential$9, v_sequential_elapsed$9, v_concurrent$9, v_concurrent_elapsed$9, v_desk_sequential$9, v_desk_sequential_elapsed$9, v_desk_concurrent$9, v_desk_concurrent_elapsed$9, v_invalid_auth$9, v_invalid_auth_started$2, v_index$7, _cont$3, _err_cont$8));
              let _bind$39;
              if (_bind$38.$tag === 1) {
                const _ok = _bind$38;
                _bind$39 = _ok._0;
              } else {
                const _err$2 = _bind$38;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$39 === undefined) {
                return;
              } else {
                const _Some = _bind$39;
                const _payload = _Some;
                _cont$3(_payload);
                return;
              }
            }
            _err_cont$8(_err);
          }, _err_cont$8);
          let _tmp$39;
          if (_bind$37.$tag === 1) {
            const _ok = _bind$37;
            _tmp$39 = _ok._0;
          } else {
            return _bind$37;
          }
          const _tmp$40 = _tmp$39;
          if (_tmp$40.$tag === 1) {
            const _Some = _tmp$40;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1988State__9(_payload, bindings$9, v_close$2, v_moonclaw_bin$9, v_moondesk_bin$9, v_instance_id, v_moon_gate_requests$9, v_moon_gate$2, v_summary$9, v_probe$5, v_desk_probe$8, v_sequential$9, v_sequential_elapsed$9, v_concurrent$9, v_concurrent_elapsed$9, v_desk_sequential$9, v_desk_sequential_elapsed$9, v_desk_concurrent$9, v_desk_concurrent_elapsed$9, v_invalid_auth$9, v_invalid_auth_started$2, v_index$7, _cont$3, _err_cont$8);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1988State__7(undefined, bindings$9, v_close$2, v_moonclaw_bin$9, v_moondesk_bin$9, v_moon_gate_requests$9, v_moon_gate$2, v_summary$9, v_probe$5, v_desk_probe$8, v_sequential$9, v_sequential_elapsed$9, v_concurrent$9, v_concurrent_elapsed$9, v_desk_sequential$9, v_desk_sequential_elapsed$9, v_desk_concurrent$9, v_desk_concurrent_elapsed$9, v_invalid_auth$9, v_invalid_auth_started$2, _cont$3, _err_cont$8);
          continue _L;
        }
      }
      case 9: {
        const _State_9 = _state$2;
        const _err_cont$9 = _State_9._23;
        const _cont$4 = _State_9._22;
        const v_index$8 = _State_9._21;
        const v_invalid_auth_started$3 = _State_9._20;
        const v_invalid_auth$10 = _State_9._19;
        const v_desk_concurrent_elapsed$10 = _State_9._18;
        const v_desk_concurrent$10 = _State_9._17;
        const v_desk_sequential_elapsed$10 = _State_9._16;
        const v_desk_sequential$10 = _State_9._15;
        const v_concurrent_elapsed$10 = _State_9._14;
        const v_concurrent$10 = _State_9._13;
        const v_sequential_elapsed$10 = _State_9._12;
        const v_sequential$10 = _State_9._11;
        const v_desk_probe$9 = _State_9._10;
        const v_probe$6 = _State_9._9;
        const v_summary$10 = _State_9._8;
        const v_moon_gate$3 = _State_9._7;
        const v_moon_gate_requests$10 = _State_9._6;
        const v_instance_id$2 = _State_9._5;
        const v_moondesk_bin$10 = _State_9._4;
        const v_moonclaw_bin$10 = _State_9._3;
        const v_close$3 = _State_9._2;
        const bindings$10 = _State_9._1;
        const _cont_param$3 = _State_9._0;
        const _bind$35 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$10, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$3, "response"), "status"), 401]);
        if (_bind$35.$tag === 1) {
          const _ok = _bind$35;
          _ok._0;
        } else {
          return _bind$35;
        }
        const _bind$36 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_invalid_auth$10, "push", [_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$3, "elapsed")]);
        if (_bind$36.$tag === 1) {
          const _ok = _bind$36;
          _ok._0;
        } else {
          return _bind$36;
        }
        v_index$8.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index$8.val, 1);
        v_index$8.val;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS19811_2awhile__8(bindings$10, v_close$3, v_moonclaw_bin$10, v_moondesk_bin$10, v_instance_id$2, v_moon_gate_requests$10, v_moon_gate$3, v_summary$10, v_probe$6, v_desk_probe$9, v_sequential$10, v_sequential_elapsed$10, v_concurrent$10, v_concurrent_elapsed$10, v_desk_sequential$10, v_desk_sequential_elapsed$10, v_desk_concurrent$10, v_desk_concurrent_elapsed$10, v_invalid_auth$10, v_invalid_auth_started$3, v_index$8, _cont$4, _err_cont$9);
        continue _L;
      }
      case 10: {
        const _State_10 = _state$2;
        const _err_cont$10 = _State_10._20;
        const _cont$5 = _State_10._19;
        const v_desk_concurrent_started = _State_10._18;
        const v_desk_concurrent$11 = _State_10._17;
        const v_desk_sequential_elapsed$11 = _State_10._16;
        const v_desk_sequential$11 = _State_10._15;
        const v_concurrent_elapsed$11 = _State_10._14;
        const v_concurrent$11 = _State_10._13;
        const v_sequential_elapsed$11 = _State_10._12;
        const v_sequential$11 = _State_10._11;
        const v_desk_probe$10 = _State_10._10;
        const v_probe$7 = _State_10._9;
        const v_summary$11 = _State_10._8;
        const v_moon_gate$4 = _State_10._7;
        const v_moon_gate_requests$11 = _State_10._6;
        const v_instance_id$3 = _State_10._5;
        const v_moondesk_bin$11 = _State_10._4;
        const v_moonclaw_bin$11 = _State_10._3;
        const v_close$4 = _State_10._2;
        const bindings$11 = _State_10._1;
        const _bind$37 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$11, "performance"), "now", []);
        let _tmp$37;
        if (_bind$37.$tag === 1) {
          const _ok = _bind$37;
          _tmp$37 = _ok._0;
        } else {
          return _bind$37;
        }
        const _p$27 = _M0FP36vectie14moondesk_2dweb6bridge6number(_tmp$37) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_desk_concurrent_started);
        const v_desk_concurrent_elapsed$11 = _p$27;
        const v_invalid_auth$11 = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
        const _bind$38 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$11, "performance"), "now", []);
        let v_invalid_auth_started$4;
        if (_bind$38.$tag === 1) {
          const _ok = _bind$38;
          v_invalid_auth_started$4 = _ok._0;
        } else {
          return _bind$38;
        }
        const v_index$9 = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS19811_2awhile__8(bindings$11, v_close$4, v_moonclaw_bin$11, v_moondesk_bin$11, v_instance_id$3, v_moon_gate_requests$11, v_moon_gate$4, v_summary$11, v_probe$7, v_desk_probe$10, v_sequential$11, v_sequential_elapsed$11, v_concurrent$11, v_concurrent_elapsed$11, v_desk_sequential$11, v_desk_sequential_elapsed$11, v_desk_concurrent$11, v_desk_concurrent_elapsed$11, v_invalid_auth$11, v_invalid_auth_started$4, v_index$9, _cont$5, _err_cont$10);
        continue _L;
      }
      case 11: {
        const _$42$while_11 = _state$2;
        const _err_cont$11 = _$42$while_11._20;
        const _cont$6 = _$42$while_11._19;
        const v_batch = _$42$while_11._18;
        const v_desk_concurrent_started$2 = _$42$while_11._17;
        const v_desk_concurrent$12 = _$42$while_11._16;
        const v_desk_sequential_elapsed$12 = _$42$while_11._15;
        const v_desk_sequential$12 = _$42$while_11._14;
        const v_concurrent_elapsed$12 = _$42$while_11._13;
        const v_concurrent$12 = _$42$while_11._12;
        const v_sequential_elapsed$12 = _$42$while_11._11;
        const v_sequential$12 = _$42$while_11._10;
        const v_desk_probe$11 = _$42$while_11._9;
        const v_probe$8 = _$42$while_11._8;
        const v_summary$12 = _$42$while_11._7;
        const v_moon_gate$5 = _$42$while_11._6;
        const v_moon_gate_requests$12 = _$42$while_11._5;
        const v_instance_id$4 = _$42$while_11._4;
        const v_moondesk_bin$12 = _$42$while_11._3;
        const v_moonclaw_bin$12 = _$42$while_11._2;
        const v_close$5 = _$42$while_11._1;
        const bindings$12 = _$42$while_11._0;
        const _p$28 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_batch.val, 5, "<");
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$28)) {
          const _tmp$38 = _M0FP36vectie14moondesk_2dweb6bridge6global("Promise");
          const _tmp$39 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
          const _tmp$40 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 20 }], 1));
          const _p$29 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_desk_probe$11, []);
          const _bind$39 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$39, "from", [_tmp$40, _p$29]);
          let _tmp$41;
          if (_bind$39.$tag === 1) {
            const _ok = _bind$39;
            _tmp$41 = _ok._0;
          } else {
            return _bind$39;
          }
          const _bind$40 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$38, "all", [_tmp$41]);
          let _tmp$42;
          if (_bind$40.$tag === 1) {
            const _ok = _bind$40;
            _tmp$42 = _ok._0;
          } else {
            return _bind$40;
          }
          const _bind$41 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$42, (_cont_param$4) => {
            let _err;
            _L$2: {
              const _bind$42 = _M0FP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs10initializeN16_2aasync__driverS878(_cont, new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__12(_cont_param$4, bindings$12, v_close$5, v_moonclaw_bin$12, v_moondesk_bin$12, v_instance_id$4, v_moon_gate_requests$12, v_moon_gate$5, v_summary$12, v_probe$8, v_desk_probe$11, v_sequential$12, v_sequential_elapsed$12, v_concurrent$12, v_concurrent_elapsed$12, v_desk_sequential$12, v_desk_sequential_elapsed$12, v_desk_concurrent$12, v_desk_concurrent_started$2, v_batch, _cont$6, _err_cont$11));
              let _bind$43;
              if (_bind$42.$tag === 1) {
                const _ok = _bind$42;
                _bind$43 = _ok._0;
              } else {
                const _err$2 = _bind$42;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$43 === undefined) {
                return;
              } else {
                const _Some = _bind$43;
                const _payload = _Some;
                _cont$6(_payload);
                return;
              }
            }
            _err_cont$11(_err);
          }, _err_cont$11);
          let _tmp$43;
          if (_bind$41.$tag === 1) {
            const _ok = _bind$41;
            _tmp$43 = _ok._0;
          } else {
            return _bind$41;
          }
          const _tmp$44 = _tmp$43;
          if (_tmp$44.$tag === 1) {
            const _Some = _tmp$44;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__12(_payload, bindings$12, v_close$5, v_moonclaw_bin$12, v_moondesk_bin$12, v_instance_id$4, v_moon_gate_requests$12, v_moon_gate$5, v_summary$12, v_probe$8, v_desk_probe$11, v_sequential$12, v_sequential_elapsed$12, v_concurrent$12, v_concurrent_elapsed$12, v_desk_sequential$12, v_desk_sequential_elapsed$12, v_desk_concurrent$12, v_desk_concurrent_started$2, v_batch, _cont$6, _err_cont$11);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__10(undefined, bindings$12, v_close$5, v_moonclaw_bin$12, v_moondesk_bin$12, v_instance_id$4, v_moon_gate_requests$12, v_moon_gate$5, v_summary$12, v_probe$8, v_desk_probe$11, v_sequential$12, v_sequential_elapsed$12, v_concurrent$12, v_concurrent_elapsed$12, v_desk_sequential$12, v_desk_sequential_elapsed$12, v_desk_concurrent$12, v_desk_concurrent_started$2, _cont$6, _err_cont$11);
          continue _L;
        }
      }
      case 12: {
        const _State_12 = _state$2;
        const _err_cont$12 = _State_12._21;
        const _cont$7 = _State_12._20;
        const v_batch$2 = _State_12._19;
        const v_desk_concurrent_started$3 = _State_12._18;
        const v_desk_concurrent$13 = _State_12._17;
        const v_desk_sequential_elapsed$13 = _State_12._16;
        const v_desk_sequential$13 = _State_12._15;
        const v_concurrent_elapsed$13 = _State_12._14;
        const v_concurrent$13 = _State_12._13;
        const v_sequential_elapsed$13 = _State_12._12;
        const v_sequential$13 = _State_12._11;
        const v_desk_probe$12 = _State_12._10;
        const v_probe$9 = _State_12._9;
        const v_summary$13 = _State_12._8;
        const v_moon_gate$6 = _State_12._7;
        const v_moon_gate_requests$13 = _State_12._6;
        const v_instance_id$5 = _State_12._5;
        const v_moondesk_bin$13 = _State_12._4;
        const v_moonclaw_bin$13 = _State_12._3;
        const v_close$6 = _State_12._2;
        const bindings$13 = _State_12._1;
        const _cont_param$4 = _State_12._0;
        const _bind$39 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_cont_param$4);
        const _bind$40 = _bind$39.len;
        const _bind$41 = _bind$39.buf;
        let _tmp$38 = 0;
        while (true) {
          const _ = _tmp$38;
          if (_ < _bind$40) {
            const item_9649 = _bind$41[_];
            const _tmp$39 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$13, "assert");
            const _tmp$40 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_9649, "payload"), "ok");
            const _bind$42 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge3get(item_9649, "payload")]);
            let _tmp$41;
            if (_bind$42.$tag === 1) {
              const _ok = _bind$42;
              _tmp$41 = _ok._0;
            } else {
              return _bind$42;
            }
            const _bind$43 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$39, "equal", [_tmp$40, true, _tmp$41]);
            if (_bind$43.$tag === 1) {
              const _ok = _bind$43;
              _ok._0;
            } else {
              return _bind$43;
            }
            const _bind$44 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_desk_concurrent$13, "push", [_M0FP36vectie14moondesk_2dweb6bridge3get(item_9649, "elapsed")]);
            if (_bind$44.$tag === 1) {
              const _ok = _bind$44;
              _ok._0;
            } else {
              return _bind$44;
            }
            _tmp$38 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        v_batch$2.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_batch$2.val, 1);
        v_batch$2.val;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS19812_2awhile__11(bindings$13, v_close$6, v_moonclaw_bin$13, v_moondesk_bin$13, v_instance_id$5, v_moon_gate_requests$13, v_moon_gate$6, v_summary$13, v_probe$9, v_desk_probe$12, v_sequential$13, v_sequential_elapsed$13, v_concurrent$13, v_concurrent_elapsed$13, v_desk_sequential$13, v_desk_sequential_elapsed$13, v_desk_concurrent$13, v_desk_concurrent_started$3, v_batch$2, _cont$7, _err_cont$12);
        continue _L;
      }
      case 13: {
        const _State_13 = _state$2;
        const _err_cont$13 = _State_13._18;
        const _cont$8 = _State_13._17;
        const v_desk_sequential_started = _State_13._16;
        const v_desk_sequential$14 = _State_13._15;
        const v_concurrent_elapsed$14 = _State_13._14;
        const v_concurrent$14 = _State_13._13;
        const v_sequential_elapsed$14 = _State_13._12;
        const v_sequential$14 = _State_13._11;
        const v_desk_probe$13 = _State_13._10;
        const v_probe$10 = _State_13._9;
        const v_summary$14 = _State_13._8;
        const v_moon_gate$7 = _State_13._7;
        const v_moon_gate_requests$14 = _State_13._6;
        const v_instance_id$6 = _State_13._5;
        const v_moondesk_bin$14 = _State_13._4;
        const v_moonclaw_bin$14 = _State_13._3;
        const v_close$7 = _State_13._2;
        const bindings$14 = _State_13._1;
        const _bind$42 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$14, "performance"), "now", []);
        let _tmp$39;
        if (_bind$42.$tag === 1) {
          const _ok = _bind$42;
          _tmp$39 = _ok._0;
        } else {
          return _bind$42;
        }
        const _p$29 = _M0FP36vectie14moondesk_2dweb6bridge6number(_tmp$39) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_desk_sequential_started);
        const v_desk_sequential_elapsed$14 = _p$29;
        const v_desk_concurrent$14 = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
        const _bind$43 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$14, "performance"), "now", []);
        let v_desk_concurrent_started$4;
        if (_bind$43.$tag === 1) {
          const _ok = _bind$43;
          v_desk_concurrent_started$4 = _ok._0;
        } else {
          return _bind$43;
        }
        const v_batch$3 = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS19812_2awhile__11(bindings$14, v_close$7, v_moonclaw_bin$14, v_moondesk_bin$14, v_instance_id$6, v_moon_gate_requests$14, v_moon_gate$7, v_summary$14, v_probe$10, v_desk_probe$13, v_sequential$14, v_sequential_elapsed$14, v_concurrent$14, v_concurrent_elapsed$14, v_desk_sequential$14, v_desk_sequential_elapsed$14, v_desk_concurrent$14, v_desk_concurrent_started$4, v_batch$3, _cont$8, _err_cont$13);
        continue _L;
      }
      case 14: {
        const _$42$while_14 = _state$2;
        const _err_cont$14 = _$42$while_14._18;
        const _cont$9 = _$42$while_14._17;
        const v_index$10 = _$42$while_14._16;
        const v_desk_sequential_started$2 = _$42$while_14._15;
        const v_desk_sequential$15 = _$42$while_14._14;
        const v_concurrent_elapsed$15 = _$42$while_14._13;
        const v_concurrent$15 = _$42$while_14._12;
        const v_sequential_elapsed$15 = _$42$while_14._11;
        const v_sequential$15 = _$42$while_14._10;
        const v_desk_probe$14 = _$42$while_14._9;
        const v_probe$11 = _$42$while_14._8;
        const v_summary$15 = _$42$while_14._7;
        const v_moon_gate$8 = _$42$while_14._6;
        const v_moon_gate_requests$15 = _$42$while_14._5;
        const v_instance_id$7 = _$42$while_14._4;
        const v_moondesk_bin$15 = _$42$while_14._3;
        const v_moonclaw_bin$15 = _$42$while_14._2;
        const v_close$8 = _$42$while_14._1;
        const bindings$15 = _$42$while_14._0;
        const _p$30 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_index$10.val, 100, "<");
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$30)) {
          const _bind$44 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_desk_probe$14, []);
          let _tmp$40;
          if (_bind$44.$tag === 1) {
            const _ok = _bind$44;
            _tmp$40 = _ok._0;
          } else {
            return _bind$44;
          }
          const _bind$45 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$40, (_cont_param$5) => {
            let _err;
            _L$2: {
              const _bind$46 = _M0FP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs10initializeN16_2aasync__driverS878(_cont, new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__15(_cont_param$5, bindings$15, v_close$8, v_moonclaw_bin$15, v_moondesk_bin$15, v_instance_id$7, v_moon_gate_requests$15, v_moon_gate$8, v_summary$15, v_probe$11, v_desk_probe$14, v_sequential$15, v_sequential_elapsed$15, v_concurrent$15, v_concurrent_elapsed$15, v_desk_sequential$15, v_desk_sequential_started$2, v_index$10, _cont$9, _err_cont$14));
              let _bind$47;
              if (_bind$46.$tag === 1) {
                const _ok = _bind$46;
                _bind$47 = _ok._0;
              } else {
                const _err$2 = _bind$46;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$47 === undefined) {
                return;
              } else {
                const _Some = _bind$47;
                const _payload = _Some;
                _cont$9(_payload);
                return;
              }
            }
            _err_cont$14(_err);
          }, _err_cont$14);
          let _tmp$41;
          if (_bind$45.$tag === 1) {
            const _ok = _bind$45;
            _tmp$41 = _ok._0;
          } else {
            return _bind$45;
          }
          const _tmp$42 = _tmp$41;
          if (_tmp$42.$tag === 1) {
            const _Some = _tmp$42;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__15(_payload, bindings$15, v_close$8, v_moonclaw_bin$15, v_moondesk_bin$15, v_instance_id$7, v_moon_gate_requests$15, v_moon_gate$8, v_summary$15, v_probe$11, v_desk_probe$14, v_sequential$15, v_sequential_elapsed$15, v_concurrent$15, v_concurrent_elapsed$15, v_desk_sequential$15, v_desk_sequential_started$2, v_index$10, _cont$9, _err_cont$14);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__13(undefined, bindings$15, v_close$8, v_moonclaw_bin$15, v_moondesk_bin$15, v_instance_id$7, v_moon_gate_requests$15, v_moon_gate$8, v_summary$15, v_probe$11, v_desk_probe$14, v_sequential$15, v_sequential_elapsed$15, v_concurrent$15, v_concurrent_elapsed$15, v_desk_sequential$15, v_desk_sequential_started$2, _cont$9, _err_cont$14);
          continue _L;
        }
      }
      case 15: {
        const _State_15 = _state$2;
        const _err_cont$15 = _State_15._19;
        const _cont$10 = _State_15._18;
        const v_index$11 = _State_15._17;
        const v_desk_sequential_started$3 = _State_15._16;
        const v_desk_sequential$16 = _State_15._15;
        const v_concurrent_elapsed$16 = _State_15._14;
        const v_concurrent$16 = _State_15._13;
        const v_sequential_elapsed$16 = _State_15._12;
        const v_sequential$16 = _State_15._11;
        const v_desk_probe$15 = _State_15._10;
        const v_probe$12 = _State_15._9;
        const v_summary$16 = _State_15._8;
        const v_moon_gate$9 = _State_15._7;
        const v_moon_gate_requests$16 = _State_15._6;
        const v_instance_id$8 = _State_15._5;
        const v_moondesk_bin$16 = _State_15._4;
        const v_moonclaw_bin$16 = _State_15._3;
        const v_close$9 = _State_15._2;
        const bindings$16 = _State_15._1;
        const _cont_param$5 = _State_15._0;
        const _tmp$40 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$16, "assert");
        const _tmp$41 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$5, "response"), "status");
        const _bind$44 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$5, "payload")]);
        let _tmp$42;
        if (_bind$44.$tag === 1) {
          const _ok = _bind$44;
          _tmp$42 = _ok._0;
        } else {
          return _bind$44;
        }
        const _bind$45 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$40, "equal", [_tmp$41, 200, _tmp$42]);
        if (_bind$45.$tag === 1) {
          const _ok = _bind$45;
          _ok._0;
        } else {
          return _bind$45;
        }
        const _tmp$43 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$16, "assert");
        const _tmp$44 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$5, "payload"), "ok");
        const _bind$46 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$5, "payload")]);
        let _tmp$45;
        if (_bind$46.$tag === 1) {
          const _ok = _bind$46;
          _tmp$45 = _ok._0;
        } else {
          return _bind$46;
        }
        const _bind$47 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$43, "equal", [_tmp$44, true, _tmp$45]);
        if (_bind$47.$tag === 1) {
          const _ok = _bind$47;
          _ok._0;
        } else {
          return _bind$47;
        }
        const _tmp$46 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$16, "assert");
        const _tmp$47 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$5, "payload"), "models");
        const _p$31 = (v_model) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_model, "name");
        const _bind$48 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$47, "map", [_p$31]);
        let _tmp$48;
        if (_bind$48.$tag === 1) {
          const _ok = _bind$48;
          _tmp$48 = _ok._0;
        } else {
          return _bind$48;
        }
        const _tmp$49 = _tmp$48;
        const _p$32 = "moongate/benchmark-model";
        const _bind$49 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$46, "deepEqual", [_tmp$49, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$32])]);
        if (_bind$49.$tag === 1) {
          const _ok = _bind$49;
          _ok._0;
        } else {
          return _bind$49;
        }
        const _tmp$50 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$16, "assert");
        const _tmp$51 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$5, "payload"), "route"), "traffic_path");
        const _p$33 = "moondesk";
        const _p$34 = "moonclaw";
        const _p$35 = "moongate";
        const _bind$50 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$50, "deepEqual", [_tmp$51, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$33, _p$34, _p$35])]);
        if (_bind$50.$tag === 1) {
          const _ok = _bind$50;
          _ok._0;
        } else {
          return _bind$50;
        }
        const _bind$51 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_desk_sequential$16, "push", [_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$5, "elapsed")]);
        if (_bind$51.$tag === 1) {
          const _ok = _bind$51;
          _ok._0;
        } else {
          return _bind$51;
        }
        v_index$11.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index$11.val, 1);
        v_index$11.val;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS19812_2awhile__14(bindings$16, v_close$9, v_moonclaw_bin$16, v_moondesk_bin$16, v_instance_id$8, v_moon_gate_requests$16, v_moon_gate$9, v_summary$16, v_probe$12, v_desk_probe$15, v_sequential$16, v_sequential_elapsed$16, v_concurrent$16, v_concurrent_elapsed$16, v_desk_sequential$16, v_desk_sequential_started$3, v_index$11, _cont$10, _err_cont$15);
        continue _L;
      }
      case 16: {
        const _State_16 = _state$2;
        const _err_cont$16 = _State_16._16;
        const _cont$11 = _State_16._15;
        const v_concurrent_started = _State_16._14;
        const v_concurrent$17 = _State_16._13;
        const v_sequential_elapsed$17 = _State_16._12;
        const v_sequential$17 = _State_16._11;
        const v_desk_probe$16 = _State_16._10;
        const v_probe$13 = _State_16._9;
        const v_summary$17 = _State_16._8;
        const v_moon_gate$10 = _State_16._7;
        const v_moon_gate_requests$17 = _State_16._6;
        const v_instance_id$9 = _State_16._5;
        const v_moondesk_bin$17 = _State_16._4;
        const v_moonclaw_bin$17 = _State_16._3;
        const v_close$10 = _State_16._2;
        const bindings$17 = _State_16._1;
        const _bind$52 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$17, "performance"), "now", []);
        let _tmp$52;
        if (_bind$52.$tag === 1) {
          const _ok = _bind$52;
          _tmp$52 = _ok._0;
        } else {
          return _bind$52;
        }
        const _p$36 = _M0FP36vectie14moondesk_2dweb6bridge6number(_tmp$52) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_concurrent_started);
        const v_concurrent_elapsed$17 = _p$36;
        const v_desk_sequential$17 = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
        const _bind$53 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$17, "performance"), "now", []);
        let v_desk_sequential_started$4;
        if (_bind$53.$tag === 1) {
          const _ok = _bind$53;
          v_desk_sequential_started$4 = _ok._0;
        } else {
          return _bind$53;
        }
        const v_index$12 = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS19812_2awhile__14(bindings$17, v_close$10, v_moonclaw_bin$17, v_moondesk_bin$17, v_instance_id$9, v_moon_gate_requests$17, v_moon_gate$10, v_summary$17, v_probe$13, v_desk_probe$16, v_sequential$17, v_sequential_elapsed$17, v_concurrent$17, v_concurrent_elapsed$17, v_desk_sequential$17, v_desk_sequential_started$4, v_index$12, _cont$11, _err_cont$16);
        continue _L;
      }
      case 17: {
        const _$42$while_17 = _state$2;
        const _err_cont$17 = _$42$while_17._16;
        const _cont$12 = _$42$while_17._15;
        const v_batch$4 = _$42$while_17._14;
        const v_concurrent_started$2 = _$42$while_17._13;
        const v_concurrent$18 = _$42$while_17._12;
        const v_sequential_elapsed$18 = _$42$while_17._11;
        const v_sequential$18 = _$42$while_17._10;
        const v_desk_probe$17 = _$42$while_17._9;
        const v_probe$14 = _$42$while_17._8;
        const v_summary$18 = _$42$while_17._7;
        const v_moon_gate$11 = _$42$while_17._6;
        const v_moon_gate_requests$18 = _$42$while_17._5;
        const v_instance_id$10 = _$42$while_17._4;
        const v_moondesk_bin$18 = _$42$while_17._3;
        const v_moonclaw_bin$18 = _$42$while_17._2;
        const v_close$11 = _$42$while_17._1;
        const bindings$18 = _$42$while_17._0;
        const _p$37 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_batch$4.val, 10, "<");
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$37)) {
          const _tmp$53 = _M0FP36vectie14moondesk_2dweb6bridge6global("Promise");
          const _tmp$54 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
          const _tmp$55 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 20 }], 1));
          const _p$38 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_probe$14, []);
          const _bind$54 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$54, "from", [_tmp$55, _p$38]);
          let _tmp$56;
          if (_bind$54.$tag === 1) {
            const _ok = _bind$54;
            _tmp$56 = _ok._0;
          } else {
            return _bind$54;
          }
          const _bind$55 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$53, "all", [_tmp$56]);
          let _tmp$57;
          if (_bind$55.$tag === 1) {
            const _ok = _bind$55;
            _tmp$57 = _ok._0;
          } else {
            return _bind$55;
          }
          const _bind$56 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$57, (_cont_param$6) => {
            let _err;
            _L$2: {
              const _bind$57 = _M0FP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs10initializeN16_2aasync__driverS878(_cont, new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__18(_cont_param$6, bindings$18, v_close$11, v_moonclaw_bin$18, v_moondesk_bin$18, v_instance_id$10, v_moon_gate_requests$18, v_moon_gate$11, v_summary$18, v_probe$14, v_desk_probe$17, v_sequential$18, v_sequential_elapsed$18, v_concurrent$18, v_concurrent_started$2, v_batch$4, _cont$12, _err_cont$17));
              let _bind$58;
              if (_bind$57.$tag === 1) {
                const _ok = _bind$57;
                _bind$58 = _ok._0;
              } else {
                const _err$2 = _bind$57;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$58 === undefined) {
                return;
              } else {
                const _Some = _bind$58;
                const _payload = _Some;
                _cont$12(_payload);
                return;
              }
            }
            _err_cont$17(_err);
          }, _err_cont$17);
          let _tmp$58;
          if (_bind$56.$tag === 1) {
            const _ok = _bind$56;
            _tmp$58 = _ok._0;
          } else {
            return _bind$56;
          }
          const _tmp$59 = _tmp$58;
          if (_tmp$59.$tag === 1) {
            const _Some = _tmp$59;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__18(_payload, bindings$18, v_close$11, v_moonclaw_bin$18, v_moondesk_bin$18, v_instance_id$10, v_moon_gate_requests$18, v_moon_gate$11, v_summary$18, v_probe$14, v_desk_probe$17, v_sequential$18, v_sequential_elapsed$18, v_concurrent$18, v_concurrent_started$2, v_batch$4, _cont$12, _err_cont$17);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__16(undefined, bindings$18, v_close$11, v_moonclaw_bin$18, v_moondesk_bin$18, v_instance_id$10, v_moon_gate_requests$18, v_moon_gate$11, v_summary$18, v_probe$14, v_desk_probe$17, v_sequential$18, v_sequential_elapsed$18, v_concurrent$18, v_concurrent_started$2, _cont$12, _err_cont$17);
          continue _L;
        }
      }
      case 18: {
        const _State_18 = _state$2;
        const _err_cont$18 = _State_18._17;
        const _cont$13 = _State_18._16;
        const v_batch$5 = _State_18._15;
        const v_concurrent_started$3 = _State_18._14;
        const v_concurrent$19 = _State_18._13;
        const v_sequential_elapsed$19 = _State_18._12;
        const v_sequential$19 = _State_18._11;
        const v_desk_probe$18 = _State_18._10;
        const v_probe$15 = _State_18._9;
        const v_summary$19 = _State_18._8;
        const v_moon_gate$12 = _State_18._7;
        const v_moon_gate_requests$19 = _State_18._6;
        const v_instance_id$11 = _State_18._5;
        const v_moondesk_bin$19 = _State_18._4;
        const v_moonclaw_bin$19 = _State_18._3;
        const v_close$12 = _State_18._2;
        const bindings$19 = _State_18._1;
        const _cont_param$6 = _State_18._0;
        const _bind$54 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_cont_param$6);
        const _bind$55 = _bind$54.len;
        const _bind$56 = _bind$54.buf;
        let _tmp$53 = 0;
        while (true) {
          const _ = _tmp$53;
          if (_ < _bind$55) {
            const item_8545 = _bind$56[_];
            const _bind$57 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$19, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_8545, "payload"), "ready"), true]);
            if (_bind$57.$tag === 1) {
              const _ok = _bind$57;
              _ok._0;
            } else {
              return _bind$57;
            }
            const _bind$58 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_concurrent$19, "push", [_M0FP36vectie14moondesk_2dweb6bridge3get(item_8545, "elapsed")]);
            if (_bind$58.$tag === 1) {
              const _ok = _bind$58;
              _ok._0;
            } else {
              return _bind$58;
            }
            _tmp$53 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        v_batch$5.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_batch$5.val, 1);
        v_batch$5.val;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS19812_2awhile__17(bindings$19, v_close$12, v_moonclaw_bin$19, v_moondesk_bin$19, v_instance_id$11, v_moon_gate_requests$19, v_moon_gate$12, v_summary$19, v_probe$15, v_desk_probe$18, v_sequential$19, v_sequential_elapsed$19, v_concurrent$19, v_concurrent_started$3, v_batch$5, _cont$13, _err_cont$18);
        continue _L;
      }
      case 19: {
        const _State_19 = _state$2;
        const _err_cont$19 = _State_19._14;
        const _cont$14 = _State_19._13;
        const v_sequential_started = _State_19._12;
        const v_sequential$20 = _State_19._11;
        const v_desk_probe$19 = _State_19._10;
        const v_probe$16 = _State_19._9;
        const v_summary$20 = _State_19._8;
        const v_moon_gate$13 = _State_19._7;
        const v_moon_gate_requests$20 = _State_19._6;
        const v_instance_id$12 = _State_19._5;
        const v_moondesk_bin$20 = _State_19._4;
        const v_moonclaw_bin$20 = _State_19._3;
        const v_close$13 = _State_19._2;
        const bindings$20 = _State_19._1;
        const _bind$57 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$20, "performance"), "now", []);
        let _tmp$54;
        if (_bind$57.$tag === 1) {
          const _ok = _bind$57;
          _tmp$54 = _ok._0;
        } else {
          return _bind$57;
        }
        const _p$38 = _M0FP36vectie14moondesk_2dweb6bridge6number(_tmp$54) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_sequential_started);
        const v_sequential_elapsed$20 = _p$38;
        const v_concurrent$20 = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
        const _bind$58 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$20, "performance"), "now", []);
        let v_concurrent_started$4;
        if (_bind$58.$tag === 1) {
          const _ok = _bind$58;
          v_concurrent_started$4 = _ok._0;
        } else {
          return _bind$58;
        }
        const v_batch$6 = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS19812_2awhile__17(bindings$20, v_close$13, v_moonclaw_bin$20, v_moondesk_bin$20, v_instance_id$12, v_moon_gate_requests$20, v_moon_gate$13, v_summary$20, v_probe$16, v_desk_probe$19, v_sequential$20, v_sequential_elapsed$20, v_concurrent$20, v_concurrent_started$4, v_batch$6, _cont$14, _err_cont$19);
        continue _L;
      }
      case 20: {
        const _$42$while_20 = _state$2;
        const _err_cont$20 = _$42$while_20._14;
        const _cont$15 = _$42$while_20._13;
        const v_index$13 = _$42$while_20._12;
        const v_sequential_started$2 = _$42$while_20._11;
        const v_sequential$21 = _$42$while_20._10;
        const v_desk_probe$20 = _$42$while_20._9;
        const v_probe$17 = _$42$while_20._8;
        const v_summary$21 = _$42$while_20._7;
        const v_moon_gate$14 = _$42$while_20._6;
        const v_moon_gate_requests$21 = _$42$while_20._5;
        const v_instance_id$13 = _$42$while_20._4;
        const v_moondesk_bin$21 = _$42$while_20._3;
        const v_moonclaw_bin$21 = _$42$while_20._2;
        const v_close$14 = _$42$while_20._1;
        const bindings$21 = _$42$while_20._0;
        const _p$39 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_index$13.val, 200, "<");
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$39)) {
          const _bind$59 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_probe$17, []);
          let _tmp$55;
          if (_bind$59.$tag === 1) {
            const _ok = _bind$59;
            _tmp$55 = _ok._0;
          } else {
            return _bind$59;
          }
          const _bind$60 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$55, (_cont_param$7) => {
            let _err;
            _L$2: {
              const _bind$61 = _M0FP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs10initializeN16_2aasync__driverS878(_cont, new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__21(_cont_param$7, bindings$21, v_close$14, v_moonclaw_bin$21, v_moondesk_bin$21, v_instance_id$13, v_moon_gate_requests$21, v_moon_gate$14, v_summary$21, v_probe$17, v_desk_probe$20, v_sequential$21, v_sequential_started$2, v_index$13, _cont$15, _err_cont$20));
              let _bind$62;
              if (_bind$61.$tag === 1) {
                const _ok = _bind$61;
                _bind$62 = _ok._0;
              } else {
                const _err$2 = _bind$61;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$62 === undefined) {
                return;
              } else {
                const _Some = _bind$62;
                const _payload = _Some;
                _cont$15(_payload);
                return;
              }
            }
            _err_cont$20(_err);
          }, _err_cont$20);
          let _tmp$56;
          if (_bind$60.$tag === 1) {
            const _ok = _bind$60;
            _tmp$56 = _ok._0;
          } else {
            return _bind$60;
          }
          const _tmp$57 = _tmp$56;
          if (_tmp$57.$tag === 1) {
            const _Some = _tmp$57;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__21(_payload, bindings$21, v_close$14, v_moonclaw_bin$21, v_moondesk_bin$21, v_instance_id$13, v_moon_gate_requests$21, v_moon_gate$14, v_summary$21, v_probe$17, v_desk_probe$20, v_sequential$21, v_sequential_started$2, v_index$13, _cont$15, _err_cont$20);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__19(undefined, bindings$21, v_close$14, v_moonclaw_bin$21, v_moondesk_bin$21, v_instance_id$13, v_moon_gate_requests$21, v_moon_gate$14, v_summary$21, v_probe$17, v_desk_probe$20, v_sequential$21, v_sequential_started$2, _cont$15, _err_cont$20);
          continue _L;
        }
      }
      case 21: {
        const _State_21 = _state$2;
        const _err_cont$21 = _State_21._15;
        const _cont$16 = _State_21._14;
        const v_index$14 = _State_21._13;
        const v_sequential_started$3 = _State_21._12;
        const v_sequential$22 = _State_21._11;
        const v_desk_probe$21 = _State_21._10;
        const v_probe$18 = _State_21._9;
        const v_summary$22 = _State_21._8;
        const v_moon_gate$15 = _State_21._7;
        const v_moon_gate_requests$22 = _State_21._6;
        const v_instance_id$14 = _State_21._5;
        const v_moondesk_bin$22 = _State_21._4;
        const v_moonclaw_bin$22 = _State_21._3;
        const v_close$15 = _State_21._2;
        const bindings$22 = _State_21._1;
        const _cont_param$7 = _State_21._0;
        const _bind$59 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$22, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$7, "payload"), "ready"), true]);
        if (_bind$59.$tag === 1) {
          const _ok = _bind$59;
          _ok._0;
        } else {
          return _bind$59;
        }
        const _bind$60 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_sequential$22, "push", [_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$7, "elapsed")]);
        if (_bind$60.$tag === 1) {
          const _ok = _bind$60;
          _ok._0;
        } else {
          return _bind$60;
        }
        v_index$14.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index$14.val, 1);
        v_index$14.val;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS19812_2awhile__20(bindings$22, v_close$15, v_moonclaw_bin$22, v_moondesk_bin$22, v_instance_id$14, v_moon_gate_requests$22, v_moon_gate$15, v_summary$22, v_probe$18, v_desk_probe$21, v_sequential$22, v_sequential_started$3, v_index$14, _cont$16, _err_cont$21);
        continue _L;
      }
      case 22: {
        const _State_22 = _state$2;
        const _err_cont$22 = _State_22._12;
        const _cont$17 = _State_22._11;
        const v_desk_probe$22 = _State_22._10;
        const v_probe$19 = _State_22._9;
        const v_summary$23 = _State_22._8;
        const v_moon_gate$16 = _State_22._7;
        const v_moon_gate_requests$23 = _State_22._6;
        const v_instance_id$15 = _State_22._5;
        const v_moondesk_bin$23 = _State_22._4;
        const v_moonclaw_bin$23 = _State_22._3;
        const v_close$16 = _State_22._2;
        const bindings$23 = _State_22._1;
        const v_sequential$23 = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
        const _bind$61 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$23, "performance"), "now", []);
        let v_sequential_started$4;
        if (_bind$61.$tag === 1) {
          const _ok = _bind$61;
          v_sequential_started$4 = _ok._0;
        } else {
          return _bind$61;
        }
        const v_index$15 = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS19812_2awhile__20(bindings$23, v_close$16, v_moonclaw_bin$23, v_moondesk_bin$23, v_instance_id$15, v_moon_gate_requests$23, v_moon_gate$16, v_summary$23, v_probe$19, v_desk_probe$22, v_sequential$23, v_sequential_started$4, v_index$15, _cont$17, _err_cont$22);
        continue _L;
      }
      case 23: {
        const _$42$while_23 = _state$2;
        const _err_cont$23 = _$42$while_23._12;
        const _cont$18 = _$42$while_23._11;
        const v_index$16 = _$42$while_23._10;
        const v_desk_probe$23 = _$42$while_23._9;
        const v_probe$20 = _$42$while_23._8;
        const v_summary$24 = _$42$while_23._7;
        const v_moon_gate$17 = _$42$while_23._6;
        const v_moon_gate_requests$24 = _$42$while_23._5;
        const v_instance_id$16 = _$42$while_23._4;
        const v_moondesk_bin$24 = _$42$while_23._3;
        const v_moonclaw_bin$24 = _$42$while_23._2;
        const v_close$17 = _$42$while_23._1;
        const bindings$24 = _$42$while_23._0;
        const _p$40 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_index$16.val, 10, "<");
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$40)) {
          const _bind$62 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_probe$20, []);
          let _tmp$55;
          if (_bind$62.$tag === 1) {
            const _ok = _bind$62;
            _tmp$55 = _ok._0;
          } else {
            return _bind$62;
          }
          const _bind$63 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$55, (_cont_param$8) => {
            let _err;
            _L$2: {
              const _bind$64 = _M0FP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs10initializeN16_2aasync__driverS878(_cont, new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__24(_cont_param$8, bindings$24, v_close$17, v_moonclaw_bin$24, v_moondesk_bin$24, v_instance_id$16, v_moon_gate_requests$24, v_moon_gate$17, v_summary$24, v_probe$20, v_desk_probe$23, v_index$16, _cont$18, _err_cont$23));
              let _bind$65;
              if (_bind$64.$tag === 1) {
                const _ok = _bind$64;
                _bind$65 = _ok._0;
              } else {
                const _err$2 = _bind$64;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$65 === undefined) {
                return;
              } else {
                const _Some = _bind$65;
                const _payload = _Some;
                _cont$18(_payload);
                return;
              }
            }
            _err_cont$23(_err);
          }, _err_cont$23);
          let _tmp$56;
          if (_bind$63.$tag === 1) {
            const _ok = _bind$63;
            _tmp$56 = _ok._0;
          } else {
            return _bind$63;
          }
          const _tmp$57 = _tmp$56;
          if (_tmp$57.$tag === 1) {
            const _Some = _tmp$57;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__24(_payload, bindings$24, v_close$17, v_moonclaw_bin$24, v_moondesk_bin$24, v_instance_id$16, v_moon_gate_requests$24, v_moon_gate$17, v_summary$24, v_probe$20, v_desk_probe$23, v_index$16, _cont$18, _err_cont$23);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__22(undefined, bindings$24, v_close$17, v_moonclaw_bin$24, v_moondesk_bin$24, v_instance_id$16, v_moon_gate_requests$24, v_moon_gate$17, v_summary$24, v_probe$20, v_desk_probe$23, _cont$18, _err_cont$23);
          continue _L;
        }
      }
      case 24: {
        const _State_24 = _state$2;
        const _err_cont$24 = _State_24._13;
        const _cont$19 = _State_24._12;
        const v_index$17 = _State_24._11;
        const v_desk_probe$24 = _State_24._10;
        const v_probe$21 = _State_24._9;
        const v_summary$25 = _State_24._8;
        const v_moon_gate$18 = _State_24._7;
        const v_moon_gate_requests$25 = _State_24._6;
        const v_instance_id$17 = _State_24._5;
        const v_moondesk_bin$25 = _State_24._4;
        const v_moonclaw_bin$25 = _State_24._3;
        const v_close$18 = _State_24._2;
        const bindings$25 = _State_24._1;
        const _cont_param$8 = _State_24._0;
        const _tmp$55 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$25, "assert");
        const _tmp$56 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$8, "response"), "status");
        const _bind$62 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$8, "payload")]);
        let _tmp$57;
        if (_bind$62.$tag === 1) {
          const _ok = _bind$62;
          _tmp$57 = _ok._0;
        } else {
          return _bind$62;
        }
        const _bind$63 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$55, "equal", [_tmp$56, 200, _tmp$57]);
        if (_bind$63.$tag === 1) {
          const _ok = _bind$63;
          _ok._0;
        } else {
          return _bind$63;
        }
        const _tmp$58 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$25, "assert");
        const _tmp$59 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$8, "payload"), "contract");
        const _p$41 = "moonclaw.moongate-route.v1";
        const _bind$64 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$58, "equal", [_tmp$59, _p$41]);
        if (_bind$64.$tag === 1) {
          const _ok = _bind$64;
          _ok._0;
        } else {
          return _bind$64;
        }
        const _bind$65 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$25, "assert"), "equal", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$8, "payload"), "ready"), true]);
        if (_bind$65.$tag === 1) {
          const _ok = _bind$65;
          _ok._0;
        } else {
          return _bind$65;
        }
        const _tmp$60 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$25, "assert");
        const _tmp$61 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$8, "payload"), "default_model");
        const _p$42 = "moongate/benchmark-model";
        const _bind$66 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$60, "equal", [_tmp$61, _p$42]);
        if (_bind$66.$tag === 1) {
          const _ok = _bind$66;
          _ok._0;
        } else {
          return _bind$66;
        }
        const _tmp$62 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$25, "assert");
        const _tmp$63 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$8, "payload"), "traffic_path");
        const _p$43 = "moondesk";
        const _p$44 = "moonclaw";
        const _p$45 = "moongate";
        const _bind$67 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$62, "deepEqual", [_tmp$63, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$43, _p$44, _p$45])]);
        if (_bind$67.$tag === 1) {
          const _ok = _bind$67;
          _ok._0;
        } else {
          return _bind$67;
        }
        const _tmp$64 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$25, "assert");
        const _tmp$65 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param$8, "response"), "headers");
        const _p$46 = "x-moonclaw-instance-id";
        const _bind$68 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$65, "get", [_p$46]);
        let _tmp$66;
        if (_bind$68.$tag === 1) {
          const _ok = _bind$68;
          _tmp$66 = _ok._0;
        } else {
          return _bind$68;
        }
        const _bind$69 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$64, "equal", [_tmp$66, v_instance_id$17]);
        if (_bind$69.$tag === 1) {
          const _ok = _bind$69;
          _ok._0;
        } else {
          return _bind$69;
        }
        v_index$17.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index$17.val, 1);
        v_index$17.val;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS19812_2awhile__23(bindings$25, v_close$18, v_moonclaw_bin$25, v_moondesk_bin$25, v_instance_id$17, v_moon_gate_requests$25, v_moon_gate$18, v_summary$25, v_probe$21, v_desk_probe$24, v_index$17, _cont$19, _err_cont$24);
        continue _L;
      }
      case 25: {
        const _State_25 = _state$2;
        const _err_cont$25 = _State_25._14;
        const _cont$20 = _State_25._13;
        const v_moondesk_healthy = _State_25._12;
        const v_moondesk_base = _State_25._11;
        const v_probe$22 = _State_25._10;
        const v_moondesk_stderr = _State_25._9;
        const v_summary$26 = _State_25._8;
        const v_moon_gate$19 = _State_25._7;
        const v_moon_gate_requests$26 = _State_25._6;
        const v_instance_id$18 = _State_25._5;
        const v_moondesk_bin$26 = _State_25._4;
        const v_moonclaw_bin$26 = _State_25._3;
        const v_close$19 = _State_25._2;
        const bindings$26 = _State_25._1;
        const _p$47 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_moondesk_healthy.val);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$47)) {
          const _tmp$67 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$48 = `MoonDesk did not become healthy: ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_moondesk_stderr.val)}`;
          const _bind$70 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$67, [_p$48]);
          let _tmp$68;
          if (_bind$70.$tag === 1) {
            const _ok = _bind$70;
            _tmp$68 = _ok._0;
          } else {
            return _bind$70;
          }
          const _bind$71 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$68);
          let _tmp$69;
          if (_bind$71.$tag === 1) {
            const _ok = _bind$71;
            _tmp$69 = _ok._0;
          } else {
            return _bind$71;
          }
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$69));
        }
        const _p$48 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$21, _err_cont$26) => {
          const _bind$70 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$26, "performance"), "now", []);
          let v_started;
          if (_bind$70.$tag === 1) {
            const _ok = _bind$70;
            v_started = _ok._0;
          } else {
            return _bind$70;
          }
          const _tmp$67 = _M0FP36vectie14moondesk_2dweb6bridge6global("fetch");
          const _p$49 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_moondesk_base)}/api/moonclaw/models`;
          const _bind$71 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$67, [_p$49]);
          let _tmp$68;
          if (_bind$71.$tag === 1) {
            const _ok = _bind$71;
            _tmp$68 = _ok._0;
          } else {
            return _bind$71;
          }
          const _bind$72 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$68, (_cont_param$9) => {
            let _err;
            _L$2: {
              const _bind$73 = _M0FP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs10initializeN16_2aasync__driverS875(new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS2368State__1(_cont_param$9, bindings$26, v_started, _cont$21, _err_cont$26));
              let _tmp$69;
              if (_bind$73.$tag === 1) {
                const _ok = _bind$73;
                _tmp$69 = _ok._0;
              } else {
                const _err$2 = _bind$73;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$70 = _tmp$69;
              if (_tmp$70.$tag === 1) {
                const _Some = _tmp$70;
                const _payload = _Some._0;
                _cont$21(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$26(_err);
          }, _err_cont$26);
          let _tmp$69;
          if (_bind$72.$tag === 1) {
            const _ok = _bind$72;
            _tmp$69 = _ok._0;
          } else {
            return _bind$72;
          }
          const _tmp$70 = _tmp$69;
          if (_tmp$70.$tag === 1) {
            const _Some = _tmp$70;
            const _payload = _Some._0;
            return _M0FP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs10initializeN16_2aasync__driverS875(new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS2368State__1(_payload, bindings$26, v_started, _cont$21, _err_cont$26));
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        });
        const v_desk_probe$25 = _p$48;
        const v_index$18 = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS19812_2awhile__23(bindings$26, v_close$19, v_moonclaw_bin$26, v_moondesk_bin$26, v_instance_id$18, v_moon_gate_requests$26, v_moon_gate$19, v_summary$26, v_probe$22, v_desk_probe$25, v_index$18, _cont$20, _err_cont$25);
        continue _L;
      }
      case 26: {
        const _$42$while_26 = _state$2;
        const _err_cont$26 = _$42$while_26._16;
        const _cont$21 = _$42$while_26._15;
        const v_moondesk_healthy$2 = _$42$while_26._14;
        const v_moondesk_deadline = _$42$while_26._13;
        const v_moondesk_base$2 = _$42$while_26._12;
        const v_probe$23 = _$42$while_26._11;
        const v_moondesk_stderr$2 = _$42$while_26._10;
        const v_moondesk = _$42$while_26._9;
        const v_summary$27 = _$42$while_26._8;
        const v_wait = _$42$while_26._7;
        const v_moon_gate$20 = _$42$while_26._6;
        const v_moon_gate_requests$27 = _$42$while_26._5;
        const v_instance_id$19 = _$42$while_26._4;
        const v_moondesk_bin$27 = _$42$while_26._3;
        const v_moonclaw_bin$27 = _$42$while_26._2;
        const v_close$20 = _$42$while_26._1;
        const bindings$27 = _$42$while_26._0;
        const _p$49 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_moondesk_healthy$2.val);
        const _bind$70 = _M0FP36vectie14moondesk_2dweb6bridge9and__thenHRPC15error5Error(_p$49, () => {
          const _bind$71 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$27, "performance"), "now", []);
          let _tmp$67;
          if (_bind$71.$tag === 1) {
            const _ok = _bind$71;
            _tmp$67 = _ok._0;
          } else {
            return _bind$71;
          }
          const _p$50 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_tmp$67, v_moondesk_deadline, "<");
          return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_p$50);
        });
        let _tmp$67;
        if (_bind$70.$tag === 1) {
          const _ok = _bind$70;
          _tmp$67 = _ok._0;
        } else {
          return _bind$70;
        }
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$67)) {
          const _p$50 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_moondesk.val, "exitCode"), _M0FP36vectie14moondesk_2dweb6bridge11null__value);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$50)) {
            const _tmp$68 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
            const _p$51 = `MoonDesk exited during startup (${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_moondesk.val, "exitCode"))}): ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_moondesk_stderr$2.val)}`;
            const _bind$71 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$68, [_p$51]);
            let _tmp$69;
            if (_bind$71.$tag === 1) {
              const _ok = _bind$71;
              _tmp$69 = _ok._0;
            } else {
              return _bind$71;
            }
            const _bind$72 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$69);
            let _tmp$70;
            if (_bind$72.$tag === 1) {
              const _ok = _bind$72;
              _tmp$70 = _ok._0;
            } else {
              return _bind$72;
            }
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$70));
          }
          const _bind$71 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$22, _err_cont$27) => {
            const _tmp$68 = _M0FP36vectie14moondesk_2dweb6bridge6global("fetch");
            const _p$51 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_moondesk_base$2)}/__moondesk_health`;
            const _bind$72 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$68, [_p$51]);
            let _tmp$69;
            if (_bind$72.$tag === 1) {
              const _ok = _bind$72;
              _tmp$69 = _ok._0;
            } else {
              return _bind$72;
            }
            const _bind$73 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$69, (_cont_param$9) => {
              let _err;
              _L$2: {
                const _bind$74 = _M0FP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs10initializeN16_2aasync__driverS876(new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS3468State__0(_cont_param$9, v_moondesk_healthy$2));
                let _bind$75;
                if (_bind$74.$tag === 1) {
                  const _ok = _bind$74;
                  _bind$75 = _ok._0;
                } else {
                  const _err$2 = _bind$74;
                  _err = _err$2._0;
                  break _L$2;
                }
                if (_bind$75 === undefined) {
                  return;
                } else {
                  const _Some = _bind$75;
                  const _payload = _Some;
                  _cont$22(_payload);
                  return;
                }
              }
              _err_cont$27(_err);
            }, _err_cont$27);
            let _tmp$70;
            if (_bind$73.$tag === 1) {
              const _ok = _bind$73;
              _tmp$70 = _ok._0;
            } else {
              return _bind$73;
            }
            const _tmp$71 = _tmp$70;
            if (_tmp$71.$tag === 1) {
              const _Some = _tmp$71;
              const _payload = _Some._0;
              return _M0FP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs10initializeN16_2aasync__driverS876(new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS3468State__0(_payload, v_moondesk_healthy$2));
            } else {
              return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
            }
          }, (_cont_param$9) => {
            let _err;
            _L$2: {
              const _bind$72 = _M0FP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs10initializeN16_2aasync__driverS878(_cont, new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__29(_cont_param$9, bindings$27, v_close$20, v_moonclaw_bin$27, v_moondesk_bin$27, v_instance_id$19, v_moon_gate_requests$27, v_moon_gate$20, v_wait, v_summary$27, v_moondesk, v_moondesk_stderr$2, v_probe$23, v_moondesk_base$2, v_moondesk_deadline, v_moondesk_healthy$2, _cont$21, _err_cont$26));
              let _bind$73;
              if (_bind$72.$tag === 1) {
                const _ok = _bind$72;
                _bind$73 = _ok._0;
              } else {
                const _err$2 = _bind$72;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$73 === undefined) {
                return;
              } else {
                const _Some = _bind$73;
                const _payload = _Some;
                _cont$21(_payload);
                return;
              }
            }
            _err_cont$26(_err);
          }, _err_cont$26);
          let _bind$72;
          if (_bind$71.$tag === 1) {
            const _ok = _bind$71;
            _bind$72 = _ok._0;
          } else {
            return _bind$71;
          }
          if (_bind$72 === undefined) {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          } else {
            const _Some = _bind$72;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__29(_payload, bindings$27, v_close$20, v_moonclaw_bin$27, v_moondesk_bin$27, v_instance_id$19, v_moon_gate_requests$27, v_moon_gate$20, v_wait, v_summary$27, v_moondesk, v_moondesk_stderr$2, v_probe$23, v_moondesk_base$2, v_moondesk_deadline, v_moondesk_healthy$2, _cont$21, _err_cont$26);
            continue _L;
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__25(undefined, bindings$27, v_close$20, v_moonclaw_bin$27, v_moondesk_bin$27, v_instance_id$19, v_moon_gate_requests$27, v_moon_gate$20, v_summary$27, v_moondesk_stderr$2, v_probe$23, v_moondesk_base$2, v_moondesk_healthy$2, _cont$21, _err_cont$26);
          continue _L;
        }
      }
      case 27: {
        const _State_27 = _state$2;
        const _err_cont$27 = _State_27._17;
        const _cont$22 = _State_27._16;
        const v_moondesk_healthy$3 = _State_27._15;
        const v_moondesk_deadline$2 = _State_27._14;
        const v_moondesk_base$3 = _State_27._13;
        const v_probe$24 = _State_27._12;
        const v_moondesk_stderr$3 = _State_27._11;
        const v_moondesk$2 = _State_27._10;
        const v_summary$28 = _State_27._9;
        const v_wait$2 = _State_27._8;
        const v_moon_gate$21 = _State_27._7;
        const v_moon_gate_requests$28 = _State_27._6;
        const v_instance_id$20 = _State_27._5;
        const v_moondesk_bin$28 = _State_27._4;
        const v_moonclaw_bin$28 = _State_27._3;
        const v_close$21 = _State_27._2;
        const bindings$28 = _State_27._1;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS19812_2awhile__26(bindings$28, v_close$21, v_moonclaw_bin$28, v_moondesk_bin$28, v_instance_id$20, v_moon_gate_requests$28, v_moon_gate$21, v_wait$2, v_summary$28, v_moondesk$2, v_moondesk_stderr$3, v_probe$24, v_moondesk_base$3, v_moondesk_deadline$2, v_moondesk_healthy$3, _cont$22, _err_cont$27);
        continue _L;
      }
      case 28: {
        const _State_28 = _state$2;
        const _err_cont$28 = _State_28._17;
        const _cont$23 = _State_28._16;
        const v_moondesk_healthy$4 = _State_28._15;
        const v_moondesk_deadline$3 = _State_28._14;
        const v_moondesk_base$4 = _State_28._13;
        const v_probe$25 = _State_28._12;
        const v_moondesk_stderr$4 = _State_28._11;
        const v_moondesk$3 = _State_28._10;
        const v_summary$29 = _State_28._9;
        const v_wait$3 = _State_28._8;
        const v_moon_gate$22 = _State_28._7;
        const v_moon_gate_requests$29 = _State_28._6;
        const v_instance_id$21 = _State_28._5;
        const v_moondesk_bin$29 = _State_28._4;
        const v_moonclaw_bin$29 = _State_28._3;
        const v_close$22 = _State_28._2;
        const bindings$29 = _State_28._1;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__27(undefined, bindings$29, v_close$22, v_moonclaw_bin$29, v_moondesk_bin$29, v_instance_id$21, v_moon_gate_requests$29, v_moon_gate$22, v_wait$3, v_summary$29, v_moondesk$3, v_moondesk_stderr$4, v_probe$25, v_moondesk_base$4, v_moondesk_deadline$3, v_moondesk_healthy$4, _cont$23, _err_cont$28);
        continue _L;
      }
      case 29: {
        const _State_29 = _state$2;
        const _err_cont$29 = _State_29._17;
        const _cont$24 = _State_29._16;
        const v_moondesk_healthy$5 = _State_29._15;
        const v_moondesk_deadline$4 = _State_29._14;
        const v_moondesk_base$5 = _State_29._13;
        const v_probe$26 = _State_29._12;
        const v_moondesk_stderr$5 = _State_29._11;
        const v_moondesk$4 = _State_29._10;
        const v_summary$30 = _State_29._9;
        const v_wait$4 = _State_29._8;
        const v_moon_gate$23 = _State_29._7;
        const v_moon_gate_requests$30 = _State_29._6;
        const v_instance_id$22 = _State_29._5;
        const v_moondesk_bin$30 = _State_29._4;
        const v_moonclaw_bin$30 = _State_29._3;
        const v_close$23 = _State_29._2;
        const bindings$30 = _State_29._1;
        const _cont_param$9 = _State_29._0;
        if (_cont_param$9.$tag === 1) {
          const _Ok = _cont_param$9;
          const _x = _Ok._0;
          if (_x.$tag === 1) {
            const _Some = _x;
            const _result = _Some._0;
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
          } else {
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__27(undefined, bindings$30, v_close$23, v_moonclaw_bin$30, v_moondesk_bin$30, v_instance_id$22, v_moon_gate_requests$30, v_moon_gate$23, v_wait$4, v_summary$30, v_moondesk$4, v_moondesk_stderr$5, v_probe$26, v_moondesk_base$5, v_moondesk_deadline$4, v_moondesk_healthy$5, _cont$24, _err_cont$29);
            continue _L;
          }
        } else {
          const _bind$71 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_wait$4, [25]);
          let _tmp$68;
          if (_bind$71.$tag === 1) {
            const _ok = _bind$71;
            _tmp$68 = _ok._0;
          } else {
            return _bind$71;
          }
          const _bind$72 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$68, (_cont_param$10) => {
            let _err;
            _L$2: {
              const _bind$73 = _M0FP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs10initializeN16_2aasync__driverS878(_cont, new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__28(_cont_param$10, bindings$30, v_close$23, v_moonclaw_bin$30, v_moondesk_bin$30, v_instance_id$22, v_moon_gate_requests$30, v_moon_gate$23, v_wait$4, v_summary$30, v_moondesk$4, v_moondesk_stderr$5, v_probe$26, v_moondesk_base$5, v_moondesk_deadline$4, v_moondesk_healthy$5, _cont$24, _err_cont$29));
              let _bind$74;
              if (_bind$73.$tag === 1) {
                const _ok = _bind$73;
                _bind$74 = _ok._0;
              } else {
                const _err$2 = _bind$73;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$74 === undefined) {
                return;
              } else {
                const _Some = _bind$74;
                const _payload = _Some;
                _cont$24(_payload);
                return;
              }
            }
            _err_cont$29(_err);
          }, _err_cont$29);
          let _tmp$69;
          if (_bind$72.$tag === 1) {
            const _ok = _bind$72;
            _tmp$69 = _ok._0;
          } else {
            return _bind$72;
          }
          const _tmp$70 = _tmp$69;
          if (_tmp$70.$tag === 1) {
            const _Some = _tmp$70;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__28(_payload, bindings$30, v_close$23, v_moonclaw_bin$30, v_moondesk_bin$30, v_instance_id$22, v_moon_gate_requests$30, v_moon_gate$23, v_wait$4, v_summary$30, v_moondesk$4, v_moondesk_stderr$5, v_probe$26, v_moondesk_base$5, v_moondesk_deadline$4, v_moondesk_healthy$5, _cont$24, _err_cont$29);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        }
      }
      case 30: {
        const _State_30 = _state$2;
        const _err_cont$30 = _State_30._18;
        const _cont$25 = _State_30._17;
        const v_probe$27 = _State_30._16;
        const v_moondesk_stderr$6 = _State_30._15;
        const v_moondesk$5 = _State_30._14;
        const v_summary$31 = _State_30._13;
        const v_wait$5 = _State_30._12;
        const v_moon_gate$24 = _State_30._11;
        const v_moon_gate_requests$31 = _State_30._10;
        const v_instance_id$23 = _State_30._9;
        const v_control_path = _State_30._8;
        const v_app_data_root = _State_30._7;
        const v_suite_root = _State_30._6;
        const v_moondesk_bin$31 = _State_30._5;
        const v_moonclaw_bin$31 = _State_30._4;
        const v_moondesk_root = _State_30._3;
        const v_close$24 = _State_30._2;
        const bindings$31 = _State_30._1;
        const _cont_param$10 = _State_30._0;
        const _tmp$68 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$31, "spawn");
        const _p$50 = "serve";
        const _p$51 = "--ui";
        const _tmp$69 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$31, "join");
        const _p$52 = "ui/rabbita-desk/dist";
        const _bind$71 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$69, [v_moondesk_root, _p$52]);
        let _tmp$70;
        if (_bind$71.$tag === 1) {
          const _ok = _bind$71;
          _tmp$70 = _ok._0;
        } else {
          return _bind$71;
        }
        const _tmp$71 = _tmp$70;
        const _p$53 = "--host";
        const _p$54 = "127.0.0.1";
        const _p$55 = "--port";
        const _bind$72 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [_cont_param$10]);
        let _tmp$72;
        if (_bind$72.$tag === 1) {
          const _ok = _bind$72;
          _tmp$72 = _ok._0;
        } else {
          return _bind$72;
        }
        const _tmp$73 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$50, v_suite_root, _p$51, _tmp$71, _p$53, _p$54, _p$55, _tmp$72]);
        const _tmp$74 = { _0: "cwd", _1: v_moondesk_root };
        const object_6297 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_6297, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("process"), "env")]);
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_6297, "LEPUSA_APP_DATA_DIR", v_app_data_root);
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_6297, "MOONDESK_EXECUTION_SANDBOX_CONFIG", v_control_path);
        const _tmp$75 = { _0: "env", _1: object_6297 };
        const _p$56 = "ignore";
        const _p$57 = "ignore";
        const _p$58 = "pipe";
        const _bind$73 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$68, [v_moondesk_bin$31, _tmp$73, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$74, _tmp$75, { _0: "stdio", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_p$56, _p$57, _p$58]) }], 3))]);
        let _tmp$76;
        if (_bind$73.$tag === 1) {
          const _ok = _bind$73;
          _tmp$76 = _ok._0;
        } else {
          return _bind$73;
        }
        v_moondesk$5.val = _tmp$76;
        v_moondesk$5.val;
        const _tmp$77 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_moondesk$5.val, "stderr");
        const _p$59 = "data";
        const _p$60 = (v_chunk) => {
          const _tmp$78 = _M0FP36vectie14moondesk_2dweb6bridge3add(v_moondesk_stderr$6.val, _M0FP36vectie14moondesk_2dweb6bridge4call(v_chunk, "toString", []));
          const _p$61 = -_M0FP36vectie14moondesk_2dweb6bridge6number(8000);
          v_moondesk_stderr$6.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$78, "slice", [_p$61]);
          v_moondesk_stderr$6.val;
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        };
        const _bind$74 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$77, "on", [_p$59, _p$60]);
        if (_bind$74.$tag === 1) {
          const _ok = _bind$74;
          _ok._0;
        } else {
          return _bind$74;
        }
        const _p$61 = `http://127.0.0.1:${_M0FP36vectie14moondesk_2dweb6bridge4text(_cont_param$10)}`;
        const v_moondesk_base$6 = _p$61;
        const _bind$75 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$31, "performance"), "now", []);
        let _tmp$78;
        if (_bind$75.$tag === 1) {
          const _ok = _bind$75;
          _tmp$78 = _ok._0;
        } else {
          return _bind$75;
        }
        const v_moondesk_deadline$5 = _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$78, 15000);
        const v_moondesk_healthy$6 = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS19812_2awhile__26(bindings$31, v_close$24, v_moonclaw_bin$31, v_moondesk_bin$31, v_instance_id$23, v_moon_gate_requests$31, v_moon_gate$24, v_wait$5, v_summary$31, v_moondesk$5, v_moondesk_stderr$6, v_probe$27, v_moondesk_base$6, v_moondesk_deadline$5, v_moondesk_healthy$6, _cont$25, _err_cont$30);
        continue _L;
      }
      case 31: {
        const _State_31 = _state$2;
        const _err_cont$31 = _State_31._21;
        const _cont$26 = _State_31._20;
        const v_moondesk_stderr$7 = _State_31._19;
        const v_stderr = _State_31._18;
        const v_moondesk$6 = _State_31._17;
        const v_summary$32 = _State_31._16;
        const v_wait$6 = _State_31._15;
        const v_reserve_port = _State_31._14;
        const v_moon_gate$25 = _State_31._13;
        const v_moon_gate_requests$32 = _State_31._12;
        const v_auth_token = _State_31._11;
        const v_instance_id$24 = _State_31._10;
        const v_daemon_info_path = _State_31._9;
        const v_control_path$2 = _State_31._8;
        const v_app_data_root$2 = _State_31._7;
        const v_suite_root$2 = _State_31._6;
        const v_moondesk_bin$32 = _State_31._5;
        const v_moonclaw_bin$32 = _State_31._4;
        const v_moondesk_root$2 = _State_31._3;
        const v_close$25 = _State_31._2;
        const bindings$32 = _State_31._1;
        const _bind$76 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$32, "existsSync"), [v_daemon_info_path]);
        let _tmp$79;
        if (_bind$76.$tag === 1) {
          const _ok = _bind$76;
          _tmp$79 = _ok._0;
        } else {
          return _bind$76;
        }
        const _p$62 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$79);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$62)) {
          const _tmp$80 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$63 = `MoonClaw daemon info was not written: ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_stderr.val)}`;
          const _bind$77 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$80, [_p$63]);
          let _tmp$81;
          if (_bind$77.$tag === 1) {
            const _ok = _bind$77;
            _tmp$81 = _ok._0;
          } else {
            return _bind$77;
          }
          const _bind$78 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$81);
          let _tmp$82;
          if (_bind$78.$tag === 1) {
            const _ok = _bind$78;
            _tmp$82 = _ok._0;
          } else {
            return _bind$78;
          }
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$82));
        }
        const _tmp$80 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
        const _tmp$81 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$32, "readFileSync");
        const _p$63 = "utf8";
        const _bind$77 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$81, [v_daemon_info_path, _p$63]);
        let _tmp$82;
        if (_bind$77.$tag === 1) {
          const _ok = _bind$77;
          _tmp$82 = _ok._0;
        } else {
          return _bind$77;
        }
        const _bind$78 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$80, "parse", [_tmp$82]);
        let v_daemon_info;
        if (_bind$78.$tag === 1) {
          const _ok = _bind$78;
          v_daemon_info = _ok._0;
        } else {
          return _bind$78;
        }
        const _p$64 = `http://127.0.0.1:${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_daemon_info, "port"))}/v1/moongate-route`;
        const v_endpoint = _p$64;
        const v_headers = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "x-moonclaw-execution-token", _1: v_auth_token }, { _0: "x-moonclaw-instance-id", _1: v_instance_id$24 }], 2));
        const _p$65 = (arg_0) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$27, _err_cont$32) => {
          const v_request_headers = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_0, () => v_headers);
          const _bind$79 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$32, "performance"), "now", []);
          let v_started;
          if (_bind$79.$tag === 1) {
            const _ok = _bind$79;
            v_started = _ok._0;
          } else {
            return _bind$79;
          }
          const _bind$80 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("fetch"), [v_endpoint, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "headers", _1: v_request_headers }], 1))]);
          let _tmp$83;
          if (_bind$80.$tag === 1) {
            const _ok = _bind$80;
            _tmp$83 = _ok._0;
          } else {
            return _bind$80;
          }
          const _bind$81 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$83, (_cont_param$11) => {
            let _err;
            _L$2: {
              const _bind$82 = _M0FP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs10initializeN16_2aasync__driverS877(new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS2048State__1(_cont_param$11, bindings$32, v_started, _cont$27, _err_cont$32));
              let _tmp$84;
              if (_bind$82.$tag === 1) {
                const _ok = _bind$82;
                _tmp$84 = _ok._0;
              } else {
                const _err$2 = _bind$82;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$85 = _tmp$84;
              if (_tmp$85.$tag === 1) {
                const _Some = _tmp$85;
                const _payload = _Some._0;
                _cont$27(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$32(_err);
          }, _err_cont$32);
          let _tmp$84;
          if (_bind$81.$tag === 1) {
            const _ok = _bind$81;
            _tmp$84 = _ok._0;
          } else {
            return _bind$81;
          }
          const _tmp$85 = _tmp$84;
          if (_tmp$85.$tag === 1) {
            const _Some = _tmp$85;
            const _payload = _Some._0;
            return _M0FP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs10initializeN16_2aasync__driverS877(new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS2048State__1(_payload, bindings$32, v_started, _cont$27, _err_cont$32));
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        });
        const v_probe$28 = _p$65;
        const _bind$79 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_reserve_port, []);
        let _tmp$83;
        if (_bind$79.$tag === 1) {
          const _ok = _bind$79;
          _tmp$83 = _ok._0;
        } else {
          return _bind$79;
        }
        const _bind$80 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$83, (_cont_param$11) => {
          let _err;
          _L$2: {
            const _bind$81 = _M0FP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs10initializeN16_2aasync__driverS878(_cont, new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__30(_cont_param$11, bindings$32, v_close$25, v_moondesk_root$2, v_moonclaw_bin$32, v_moondesk_bin$32, v_suite_root$2, v_app_data_root$2, v_control_path$2, v_instance_id$24, v_moon_gate_requests$32, v_moon_gate$25, v_wait$6, v_summary$32, v_moondesk$6, v_moondesk_stderr$7, v_probe$28, _cont$26, _err_cont$31));
            let _bind$82;
            if (_bind$81.$tag === 1) {
              const _ok = _bind$81;
              _bind$82 = _ok._0;
            } else {
              const _err$2 = _bind$81;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$82 === undefined) {
              return;
            } else {
              const _Some = _bind$82;
              const _payload = _Some;
              _cont$26(_payload);
              return;
            }
          }
          _err_cont$31(_err);
        }, _err_cont$31);
        let _tmp$84;
        if (_bind$80.$tag === 1) {
          const _ok = _bind$80;
          _tmp$84 = _ok._0;
        } else {
          return _bind$80;
        }
        const _tmp$85 = _tmp$84;
        if (_tmp$85.$tag === 1) {
          const _Some = _tmp$85;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__30(_payload, bindings$32, v_close$25, v_moondesk_root$2, v_moonclaw_bin$32, v_moondesk_bin$32, v_suite_root$2, v_app_data_root$2, v_control_path$2, v_instance_id$24, v_moon_gate_requests$32, v_moon_gate$25, v_wait$6, v_summary$32, v_moondesk$6, v_moondesk_stderr$7, v_probe$28, _cont$26, _err_cont$31);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 32: {
        const _$42$while_32 = _state$2;
        const _err_cont$32 = _$42$while_32._22;
        const _cont$27 = _$42$while_32._21;
        const v_deadline = _$42$while_32._20;
        const v_moondesk_stderr$8 = _$42$while_32._19;
        const v_stderr$2 = _$42$while_32._18;
        const v_moondesk$7 = _$42$while_32._17;
        const v_moonclaw = _$42$while_32._16;
        const v_summary$33 = _$42$while_32._15;
        const v_wait$7 = _$42$while_32._14;
        const v_reserve_port$2 = _$42$while_32._13;
        const v_moon_gate$26 = _$42$while_32._12;
        const v_moon_gate_requests$33 = _$42$while_32._11;
        const v_auth_token$2 = _$42$while_32._10;
        const v_instance_id$25 = _$42$while_32._9;
        const v_daemon_info_path$2 = _$42$while_32._8;
        const v_control_path$3 = _$42$while_32._7;
        const v_app_data_root$3 = _$42$while_32._6;
        const v_suite_root$3 = _$42$while_32._5;
        const v_moondesk_bin$33 = _$42$while_32._4;
        const v_moonclaw_bin$33 = _$42$while_32._3;
        const v_moondesk_root$3 = _$42$while_32._2;
        const v_close$26 = _$42$while_32._1;
        const bindings$33 = _$42$while_32._0;
        const _bind$81 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$33, "existsSync"), [v_daemon_info_path$2]);
        let _tmp$86;
        if (_bind$81.$tag === 1) {
          const _ok = _bind$81;
          _tmp$86 = _ok._0;
        } else {
          return _bind$81;
        }
        const _p$66 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$86);
        const _bind$82 = _M0FP36vectie14moondesk_2dweb6bridge9and__thenHRPC15error5Error(_p$66, () => {
          const _bind$83 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$33, "performance"), "now", []);
          let _tmp$87;
          if (_bind$83.$tag === 1) {
            const _ok = _bind$83;
            _tmp$87 = _ok._0;
          } else {
            return _bind$83;
          }
          const _p$67 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_tmp$87, v_deadline, "<");
          return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_p$67);
        });
        let _tmp$87;
        if (_bind$82.$tag === 1) {
          const _ok = _bind$82;
          _tmp$87 = _ok._0;
        } else {
          return _bind$82;
        }
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$87)) {
          const _p$67 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_moonclaw.val, "exitCode"), _M0FP36vectie14moondesk_2dweb6bridge11null__value);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$67)) {
            const _tmp$88 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
            const _p$68 = `MoonClaw exited during startup (${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_moonclaw.val, "exitCode"))}): ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_stderr$2.val)}`;
            const _bind$83 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$88, [_p$68]);
            let _tmp$89;
            if (_bind$83.$tag === 1) {
              const _ok = _bind$83;
              _tmp$89 = _ok._0;
            } else {
              return _bind$83;
            }
            const _bind$84 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$89);
            let _tmp$90;
            if (_bind$84.$tag === 1) {
              const _ok = _bind$84;
              _tmp$90 = _ok._0;
            } else {
              return _bind$84;
            }
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$90));
          }
          const _bind$83 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_wait$7, [25]);
          let _tmp$88;
          if (_bind$83.$tag === 1) {
            const _ok = _bind$83;
            _tmp$88 = _ok._0;
          } else {
            return _bind$83;
          }
          const _bind$84 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$88, (_cont_param$11) => {
            let _err;
            _L$2: {
              const _bind$85 = _M0FP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs10initializeN16_2aasync__driverS878(_cont, new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__33(_cont_param$11, bindings$33, v_close$26, v_moondesk_root$3, v_moonclaw_bin$33, v_moondesk_bin$33, v_suite_root$3, v_app_data_root$3, v_control_path$3, v_daemon_info_path$2, v_instance_id$25, v_auth_token$2, v_moon_gate_requests$33, v_moon_gate$26, v_reserve_port$2, v_wait$7, v_summary$33, v_moonclaw, v_moondesk$7, v_stderr$2, v_moondesk_stderr$8, v_deadline, _cont$27, _err_cont$32));
              let _bind$86;
              if (_bind$85.$tag === 1) {
                const _ok = _bind$85;
                _bind$86 = _ok._0;
              } else {
                const _err$2 = _bind$85;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$86 === undefined) {
                return;
              } else {
                const _Some = _bind$86;
                const _payload = _Some;
                _cont$27(_payload);
                return;
              }
            }
            _err_cont$32(_err);
          }, _err_cont$32);
          let _tmp$89;
          if (_bind$84.$tag === 1) {
            const _ok = _bind$84;
            _tmp$89 = _ok._0;
          } else {
            return _bind$84;
          }
          const _tmp$90 = _tmp$89;
          if (_tmp$90.$tag === 1) {
            const _Some = _tmp$90;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__33(_payload, bindings$33, v_close$26, v_moondesk_root$3, v_moonclaw_bin$33, v_moondesk_bin$33, v_suite_root$3, v_app_data_root$3, v_control_path$3, v_daemon_info_path$2, v_instance_id$25, v_auth_token$2, v_moon_gate_requests$33, v_moon_gate$26, v_reserve_port$2, v_wait$7, v_summary$33, v_moonclaw, v_moondesk$7, v_stderr$2, v_moondesk_stderr$8, v_deadline, _cont$27, _err_cont$32);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__31(undefined, bindings$33, v_close$26, v_moondesk_root$3, v_moonclaw_bin$33, v_moondesk_bin$33, v_suite_root$3, v_app_data_root$3, v_control_path$3, v_daemon_info_path$2, v_instance_id$25, v_auth_token$2, v_moon_gate_requests$33, v_moon_gate$26, v_reserve_port$2, v_wait$7, v_summary$33, v_moondesk$7, v_stderr$2, v_moondesk_stderr$8, _cont$27, _err_cont$32);
          continue _L;
        }
      }
      case 33: {
        const _State_33 = _state$2;
        const _err_cont$33 = _State_33._23;
        const _cont$28 = _State_33._22;
        const v_deadline$2 = _State_33._21;
        const v_moondesk_stderr$9 = _State_33._20;
        const v_stderr$3 = _State_33._19;
        const v_moondesk$8 = _State_33._18;
        const v_moonclaw$2 = _State_33._17;
        const v_summary$34 = _State_33._16;
        const v_wait$8 = _State_33._15;
        const v_reserve_port$3 = _State_33._14;
        const v_moon_gate$27 = _State_33._13;
        const v_moon_gate_requests$34 = _State_33._12;
        const v_auth_token$3 = _State_33._11;
        const v_instance_id$26 = _State_33._10;
        const v_daemon_info_path$3 = _State_33._9;
        const v_control_path$4 = _State_33._8;
        const v_app_data_root$4 = _State_33._7;
        const v_suite_root$4 = _State_33._6;
        const v_moondesk_bin$34 = _State_33._5;
        const v_moonclaw_bin$34 = _State_33._4;
        const v_moondesk_root$4 = _State_33._3;
        const v_close$27 = _State_33._2;
        const bindings$34 = _State_33._1;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS19812_2awhile__32(bindings$34, v_close$27, v_moondesk_root$4, v_moonclaw_bin$34, v_moondesk_bin$34, v_suite_root$4, v_app_data_root$4, v_control_path$4, v_daemon_info_path$3, v_instance_id$26, v_auth_token$3, v_moon_gate_requests$34, v_moon_gate$27, v_reserve_port$3, v_wait$8, v_summary$34, v_moonclaw$2, v_moondesk$8, v_stderr$3, v_moondesk_stderr$9, v_deadline$2, _cont$28, _err_cont$33);
        continue _L;
      }
      default: {
        const _State_34 = _state$2;
        const _err_cont$34 = _State_34._23;
        const _cont$29 = _State_34._22;
        const v_moondesk_stderr$10 = _State_34._21;
        const v_stderr$4 = _State_34._20;
        const v_moondesk$9 = _State_34._19;
        const v_moonclaw$3 = _State_34._18;
        const v_summary$35 = _State_34._17;
        const v_wait$9 = _State_34._16;
        const v_reserve_port$4 = _State_34._15;
        const v_moon_gate$28 = _State_34._14;
        const v_moon_gate_requests$35 = _State_34._13;
        const v_auth_token$4 = _State_34._12;
        const v_instance_id$27 = _State_34._11;
        const v_daemon_info_path$4 = _State_34._10;
        const v_control_path$5 = _State_34._9;
        const v_app_data_root$5 = _State_34._8;
        const v_suite_root$5 = _State_34._7;
        const v_moondesk_bin$35 = _State_34._6;
        const v_moonclaw_bin$35 = _State_34._5;
        const v_moonclaw_root = _State_34._4;
        const v_moondesk_root$5 = _State_34._3;
        const v_close$28 = _State_34._2;
        const bindings$35 = _State_34._1;
        const _cont_param$11 = _State_34._0;
        const _tmp$88 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$35, "writeFileSync");
        const _tmp$89 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$35, "join");
        const _p$67 = ".moonsuite/suite-status.json";
        const _bind$83 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$89, [v_suite_root$5, _p$67]);
        let _tmp$90;
        if (_bind$83.$tag === 1) {
          const _ok = _bind$83;
          _tmp$90 = _ok._0;
        } else {
          return _bind$83;
        }
        const _tmp$91 = _tmp$90;
        const _tmp$92 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
        const _p$68 = "moon.suite.status.v2";
        const _tmp$93 = { _0: "contract", _1: _p$68 };
        const _p$69 = "moongate";
        const _tmp$94 = { _0: "service", _1: _p$69 };
        const _p$70 = "running";
        const _tmp$95 = { _0: "status", _1: _p$70 };
        const _tmp$96 = { _0: "ready", _1: true };
        const _p$71 = "moon.suite.service.v1";
        const _tmp$97 = { _0: "contract", _1: _p$71 };
        const _p$72 = "moongate";
        const _tmp$98 = { _0: "service", _1: _p$72 };
        const _p$73 = `http://127.0.0.1:${_M0FP36vectie14moondesk_2dweb6bridge4text(_cont_param$11)}`;
        const _tmp$99 = { _0: "baseUrl", _1: _p$73 };
        const _p$74 = "benchmark-model";
        const _bind$84 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$92, "stringify", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$93, _tmp$94, _tmp$95, _tmp$96, { _0: "manifest", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$97, _tmp$98, _tmp$99, { _0: "defaultModel", _1: _p$74 }], 4)) }], 5))]);
        let _tmp$100;
        if (_bind$84.$tag === 1) {
          const _ok = _bind$84;
          _tmp$100 = _ok._0;
        } else {
          return _bind$84;
        }
        const _bind$85 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$88, [_tmp$91, _tmp$100]);
        if (_bind$85.$tag === 1) {
          const _ok = _bind$85;
          _ok._0;
        } else {
          return _bind$85;
        }
        const _tmp$101 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings$35, "spawn");
        const _p$75 = "daemon";
        const _p$76 = "--port";
        const _p$77 = "0";
        const _p$78 = "--serve";
        const _tmp$102 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$75, _p$76, _p$77, _p$78, v_suite_root$5]);
        const _tmp$103 = { _0: "cwd", _1: v_moonclaw_root };
        const object_4776 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_4776, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("process"), "env")]);
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_4776, "LEPUSA_APP_DATA_DIR", v_app_data_root$5);
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_4776, "MOONDESK_EXECUTION_SANDBOX_CONFIG", v_control_path$5);
        const _tmp$104 = { _0: "env", _1: object_4776 };
        const _p$79 = "ignore";
        const _p$80 = "ignore";
        const _p$81 = "pipe";
        const _bind$86 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$101, [v_moonclaw_bin$35, _tmp$102, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$103, _tmp$104, { _0: "stdio", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_p$79, _p$80, _p$81]) }], 3))]);
        let _tmp$105;
        if (_bind$86.$tag === 1) {
          const _ok = _bind$86;
          _tmp$105 = _ok._0;
        } else {
          return _bind$86;
        }
        v_moonclaw$3.val = _tmp$105;
        v_moonclaw$3.val;
        const _tmp$106 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_moonclaw$3.val, "stderr");
        const _p$82 = "data";
        const _p$83 = (v_chunk) => {
          const _tmp$107 = _M0FP36vectie14moondesk_2dweb6bridge3add(v_stderr$4.val, _M0FP36vectie14moondesk_2dweb6bridge4call(v_chunk, "toString", []));
          const _p$84 = -_M0FP36vectie14moondesk_2dweb6bridge6number(8000);
          v_stderr$4.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$107, "slice", [_p$84]);
          v_stderr$4.val;
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        };
        const _bind$87 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$106, "on", [_p$82, _p$83]);
        if (_bind$87.$tag === 1) {
          const _ok = _bind$87;
          _ok._0;
        } else {
          return _bind$87;
        }
        const _bind$88 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings$35, "performance"), "now", []);
        let _tmp$107;
        if (_bind$88.$tag === 1) {
          const _ok = _bind$88;
          _tmp$107 = _ok._0;
        } else {
          return _bind$88;
        }
        const v_deadline$3 = _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$107, 15000);
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS19812_2awhile__32(bindings$35, v_close$28, v_moondesk_root$5, v_moonclaw_bin$35, v_moondesk_bin$35, v_suite_root$5, v_app_data_root$5, v_control_path$5, v_daemon_info_path$4, v_instance_id$27, v_auth_token$4, v_moon_gate_requests$35, v_moon_gate$28, v_reserve_port$4, v_wait$9, v_summary$35, v_moonclaw$3, v_moondesk$9, v_stderr$4, v_moondesk_stderr$10, v_deadline$3, _cont$29, _err_cont$34);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs10initialize(bindings) {
  return _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_listen = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_close = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "dirname");
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "fileURLToPath"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "meta"), "url")]);
    let _tmp$3;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$3 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$2, [_tmp$3]);
    let v_script_root;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      v_script_root = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "resolve");
    const _p$2 = "..";
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$4, [v_script_root, _p$2]);
    let v_moondesk_root;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      v_moondesk_root = _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "resolve");
    const _p$3 = "../moonclaw";
    const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$5, [v_moondesk_root, _p$3]);
    let v_default_moon_claw_root;
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      v_default_moon_claw_root = _ok._0;
    } else {
      return _bind$6;
    }
    const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "resolve"), [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("process"), "env"), "MOONCLAW_ROOT"), () => v_default_moon_claw_root)]);
    let v_moonclaw_root;
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      v_moonclaw_root = _ok._0;
    } else {
      return _bind$7;
    }
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("process"), "env"), "MOONCLAW_BIN");
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "join");
    const _p$4 = "_build/native/release/build/cmd/main/main.exe";
    const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$7, [v_moonclaw_root, _p$4]);
    let _tmp$8;
    if (_bind$8.$tag === 1) {
      const _ok = _bind$8;
      _tmp$8 = _ok._0;
    } else {
      return _bind$8;
    }
    const _tmp$9 = _tmp$8;
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "join");
    const _p$5 = "_build/native/debug/build/cmd/main/main.exe";
    const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$10, [v_moonclaw_root, _p$5]);
    let _tmp$11;
    if (_bind$9.$tag === 1) {
      const _ok = _bind$9;
      _tmp$11 = _ok._0;
    } else {
      return _bind$9;
    }
    const _tmp$12 = _tmp$11;
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "join");
    const _p$6 = "_build/native/release/build/vectie/moonclaw/cmd/main/main.exe";
    const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$13, [v_moonclaw_root, _p$6]);
    let _tmp$14;
    if (_bind$10.$tag === 1) {
      const _ok = _bind$10;
      _tmp$14 = _ok._0;
    } else {
      return _bind$10;
    }
    const _tmp$15 = _tmp$14;
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "join");
    const _p$7 = "_build/native/debug/build/vectie/moonclaw/cmd/main/main.exe";
    const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$16, [v_moonclaw_root, _p$7]);
    let _tmp$17;
    if (_bind$11.$tag === 1) {
      const _ok = _bind$11;
      _tmp$17 = _ok._0;
    } else {
      return _bind$11;
    }
    const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$6, _tmp$9, _tmp$12, _tmp$15, _tmp$17]), "filter", [_M0FP36vectie14moondesk_2dweb6bridge6global("Boolean")]);
    let v_candidate_bins;
    if (_bind$12.$tag === 1) {
      const _ok = _bind$12;
      v_candidate_bins = _ok._0;
    } else {
      return _bind$12;
    }
    const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_candidate_bins, "find", [_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "existsSync")]);
    let v_moonclaw_bin;
    if (_bind$13.$tag === 1) {
      const _ok = _bind$13;
      v_moonclaw_bin = _ok._0;
    } else {
      return _bind$13;
    }
    const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_moonclaw_bin);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$8)) {
      const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$9 = "MoonClaw binary not found; build ../moonclaw or set MOONCLAW_BIN";
      const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$18, [_p$9]);
      let _tmp$19;
      if (_bind$14.$tag === 1) {
        const _ok = _bind$14;
        _tmp$19 = _ok._0;
      } else {
        return _bind$14;
      }
      const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$19);
      let _tmp$20;
      if (_bind$15.$tag === 1) {
        const _ok = _bind$15;
        _tmp$20 = _ok._0;
      } else {
        return _bind$15;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$20));
    }
    const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("process"), "env"), "MOONDESK_BIN");
    const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "join");
    const _p$9 = "_build/native/release/build/cmd/main/main.exe";
    const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$19, [v_moondesk_root, _p$9]);
    let _tmp$20;
    if (_bind$14.$tag === 1) {
      const _ok = _bind$14;
      _tmp$20 = _ok._0;
    } else {
      return _bind$14;
    }
    const _tmp$21 = _tmp$20;
    const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "join");
    const _p$10 = "_build/native/debug/build/cmd/main/main.exe";
    const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$22, [v_moondesk_root, _p$10]);
    let _tmp$23;
    if (_bind$15.$tag === 1) {
      const _ok = _bind$15;
      _tmp$23 = _ok._0;
    } else {
      return _bind$15;
    }
    const _bind$16 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$18, _tmp$21, _tmp$23]), "filter", [_M0FP36vectie14moondesk_2dweb6bridge6global("Boolean")]);
    let v_candidate_moon_desk_bins;
    if (_bind$16.$tag === 1) {
      const _ok = _bind$16;
      v_candidate_moon_desk_bins = _ok._0;
    } else {
      return _bind$16;
    }
    const _bind$17 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_candidate_moon_desk_bins, "find", [_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "existsSync")]);
    let v_moondesk_bin;
    if (_bind$17.$tag === 1) {
      const _ok = _bind$17;
      v_moondesk_bin = _ok._0;
    } else {
      return _bind$17;
    }
    const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_moondesk_bin);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$11)) {
      const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$12 = "MoonDesk binary not found; build this repository or set MOONDESK_BIN";
      const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$24, [_p$12]);
      let _tmp$25;
      if (_bind$18.$tag === 1) {
        const _ok = _bind$18;
        _tmp$25 = _ok._0;
      } else {
        return _bind$18;
      }
      const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$25);
      let _tmp$26;
      if (_bind$19.$tag === 1) {
        const _ok = _bind$19;
        _tmp$26 = _ok._0;
      } else {
        return _bind$19;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$26));
    }
    const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "mkdirSync");
    const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "join");
    const _p$12 = "_build";
    const _bind$18 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$25, [v_moondesk_root, _p$12]);
    let _tmp$26;
    if (_bind$18.$tag === 1) {
      const _ok = _bind$18;
      _tmp$26 = _ok._0;
    } else {
      return _bind$18;
    }
    const _bind$19 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$24, [_tmp$26, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "recursive", _1: true }], 1))]);
    if (_bind$19.$tag === 1) {
      const _ok = _bind$19;
      _ok._0;
    } else {
      return _bind$19;
    }
    const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "realpathSync");
    const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "mkdtempSync");
    const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "join");
    const _p$13 = "_build/routing-benchmark-";
    const _bind$20 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$29, [v_moondesk_root, _p$13]);
    let _tmp$30;
    if (_bind$20.$tag === 1) {
      const _ok = _bind$20;
      _tmp$30 = _ok._0;
    } else {
      return _bind$20;
    }
    const _bind$21 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$28, [_tmp$30]);
    let _tmp$31;
    if (_bind$21.$tag === 1) {
      const _ok = _bind$21;
      _tmp$31 = _ok._0;
    } else {
      return _bind$21;
    }
    const _bind$22 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$27, [_tmp$31]);
    let v_temporary_root;
    if (_bind$22.$tag === 1) {
      const _ok = _bind$22;
      v_temporary_root = _ok._0;
    } else {
      return _bind$22;
    }
    const _tmp$32 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "join");
    const _p$14 = "suite";
    const _bind$23 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$32, [v_temporary_root, _p$14]);
    let v_suite_root;
    if (_bind$23.$tag === 1) {
      const _ok = _bind$23;
      v_suite_root = _ok._0;
    } else {
      return _bind$23;
    }
    const _tmp$33 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "join");
    const _p$15 = "app-data";
    const _bind$24 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$33, [v_temporary_root, _p$15]);
    let v_app_data_root;
    if (_bind$24.$tag === 1) {
      const _ok = _bind$24;
      v_app_data_root = _ok._0;
    } else {
      return _bind$24;
    }
    const _tmp$34 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "join");
    const _p$16 = "control/execution-sandbox";
    const _bind$25 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$34, [v_app_data_root, _p$16]);
    let v_control_root;
    if (_bind$25.$tag === 1) {
      const _ok = _bind$25;
      v_control_root = _ok._0;
    } else {
      return _bind$25;
    }
    const _tmp$35 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "join");
    const _p$17 = "control.json";
    const _bind$26 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$35, [v_control_root, _p$17]);
    let v_control_path;
    if (_bind$26.$tag === 1) {
      const _ok = _bind$26;
      v_control_path = _ok._0;
    } else {
      return _bind$26;
    }
    const _tmp$36 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "join");
    const _p$18 = ".moonsuite/products/moonclaw/daemon.json";
    const _bind$27 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$36, [v_suite_root, _p$18]);
    let v_daemon_info_path;
    if (_bind$27.$tag === 1) {
      const _ok = _bind$27;
      v_daemon_info_path = _ok._0;
    } else {
      return _bind$27;
    }
    const _p$19 = "0123456789abcdef0123456789abcdef";
    const v_instance_id = _p$19;
    const _p$20 = "a";
    const _bind$28 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_p$20, "repeat", [64]);
    let v_auth_token;
    if (_bind$28.$tag === 1) {
      const _ok = _bind$28;
      v_auth_token = _ok._0;
    } else {
      return _bind$28;
    }
    const _tmp$37 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "mkdirSync");
    const _tmp$38 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "join");
    const _p$21 = ".moonsuite";
    const _bind$29 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$38, [v_suite_root, _p$21]);
    let _tmp$39;
    if (_bind$29.$tag === 1) {
      const _ok = _bind$29;
      _tmp$39 = _ok._0;
    } else {
      return _bind$29;
    }
    const _bind$30 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$37, [_tmp$39, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "recursive", _1: true }], 1))]);
    if (_bind$30.$tag === 1) {
      const _ok = _bind$30;
      _ok._0;
    } else {
      return _bind$30;
    }
    const _bind$31 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "mkdirSync"), [v_control_root, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "recursive", _1: true }, { _0: "mode", _1: 448 }], 2))]);
    if (_bind$31.$tag === 1) {
      const _ok = _bind$31;
      _ok._0;
    } else {
      return _bind$31;
    }
    const _tmp$40 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "writeFileSync");
    const _tmp$41 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
    const _tmp$42 = { _0: "protocol_version", _1: 1 };
    const _tmp$43 = { _0: "instance_id", _1: v_instance_id };
    const _tmp$44 = { _0: "auth_token", _1: v_auth_token };
    const _p$22 = "routing-benchmark";
    const _bind$32 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$41, "stringify", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$42, _tmp$43, _tmp$44, { _0: "workspace_id", _1: _p$22 }, { _0: "workspace_root", _1: v_suite_root }], 5))]);
    let _tmp$45;
    if (_bind$32.$tag === 1) {
      const _ok = _bind$32;
      _tmp$45 = _ok._0;
    } else {
      return _bind$32;
    }
    const _bind$33 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$40, [v_control_path, _tmp$45, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "mode", _1: 384 }], 1))]);
    if (_bind$33.$tag === 1) {
      const _ok = _bind$33;
      _ok._0;
    } else {
      return _bind$33;
    }
    const v_moon_gate_requests = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _tmp$46 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "createServer");
    const _p$23 = (v_request, v_response) => {
      v_moon_gate_requests.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_moon_gate_requests.val, 1);
      v_moon_gate_requests.val;
      const _tmp$47 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_request, "url");
      const _p$24 = "/openclaw/v1/models";
      const _p$25 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$47, _p$24);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$25)) {
        const _p$26 = "application/json";
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_response, "writeHead", [200, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "content-type", _1: _p$26 }], 1))]);
        const _tmp$48 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
        const _p$27 = "benchmark-model";
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_response, "end", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$48, "stringify", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "data", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: _p$27 }, { _0: "context_window", _1: 128000 }], 2))]) }], 1))])]);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const _tmp$48 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_request, "url");
      const _p$26 = "/health";
      const _p$27 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$48, _p$26);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$27)) {
        const _p$28 = "application/json";
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_response, "writeHead", [200, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "content-type", _1: _p$28 }], 1))]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_response, "end", [_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "ready", _1: true }], 1))])]);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(v_response, "writeHead", [404]), "end", []);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _bind$34 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$46, [_p$23]);
    let v_moon_gate;
    if (_bind$34.$tag === 1) {
      const _ok = _bind$34;
      v_moon_gate = _ok._0;
    } else {
      return _bind$34;
    }
    const _p$24 = (v_server) => {
      const _tmp$47 = _M0FP36vectie14moondesk_2dweb6bridge6global("Promise");
      const _p$25 = (v_resolve_listen, v_reject) => {
        const _p$26 = "error";
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_server, "once", [_p$26, v_reject]);
        const _p$27 = "127.0.0.1";
        const _p$28 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_resolve_listen, [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_server, "address", []), "port")]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_server, "listen", [0, _p$27, _p$28]);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$47, [_p$25]);
    };
    v_listen.val = _p$24;
    const _p$25 = (v_server) => {
      const _tmp$47 = _M0FP36vectie14moondesk_2dweb6bridge6global("Promise");
      const _p$26 = (v_resolve_close, v_reject) => {
        const _p$27 = (v_error) => _M0FP36vectie14moondesk_2dweb6bridge5truth(v_error) ? _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reject, [v_error]) : _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_resolve_close, []);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_server, "close", [_p$27]);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$47, [_p$26]);
    };
    v_close.val = _p$25;
    const _p$26 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
      const _bind$35 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "createServer"), []);
      let v_server;
      if (_bind$35.$tag === 1) {
        const _ok = _bind$35;
        v_server = _ok._0;
      } else {
        return _bind$35;
      }
      const _bind$36 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_listen.val, [v_server]);
      let _tmp$47;
      if (_bind$36.$tag === 1) {
        const _ok = _bind$36;
        _tmp$47 = _ok._0;
      } else {
        return _bind$36;
      }
      const _bind$37 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$47, (_cont_param) => {
        let _err;
        _L: {
          const _bind$38 = _M0FP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs10initializeN16_2aasync__driverS874(new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1708State__1(_cont_param, v_close, v_server, _cont$2, _err_cont$2));
          let _tmp$48;
          if (_bind$38.$tag === 1) {
            const _ok = _bind$38;
            _tmp$48 = _ok._0;
          } else {
            const _err$2 = _bind$38;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$49 = _tmp$48;
          if (_tmp$49.$tag === 1) {
            const _Some = _tmp$49;
            const _payload = _Some._0;
            _cont$2(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$48;
      if (_bind$37.$tag === 1) {
        const _ok = _bind$37;
        _tmp$48 = _ok._0;
      } else {
        return _bind$37;
      }
      const _tmp$49 = _tmp$48;
      if (_tmp$49.$tag === 1) {
        const _Some = _tmp$49;
        const _payload = _Some._0;
        return _M0FP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs10initializeN16_2aasync__driverS874(new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1708State__1(_payload, v_close, v_server, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    const v_reserve_port = _p$26;
    const _p$27 = (v_milliseconds) => {
      const _tmp$47 = _M0FP36vectie14moondesk_2dweb6bridge6global("Promise");
      const _p$28 = (v_resolve_wait) => _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("setTimeout"), [v_resolve_wait, v_milliseconds]);
      return _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$47, [_p$28]);
    };
    const v_wait = _p$27;
    const _p$28 = (v_values, v_fraction) => {
      const _tmp$47 = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_values])]));
      const _p$29 = (v_left, v_right) => {
        const _p$30 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_left) - _M0FP36vectie14moondesk_2dweb6bridge6number(v_right);
        return _p$30;
      };
      const v_sorted = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$47, "sort", [_p$29]);
      const _tmp$48 = _M0FP36vectie14moondesk_2dweb6bridge6global("Math");
      const _p$30 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_sorted, "length")) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
      const _tmp$49 = _M0FP36vectie14moondesk_2dweb6bridge6global("Math");
      const _p$31 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_sorted, "length")) * _M0FP36vectie14moondesk_2dweb6bridge6number(v_fraction);
      const _p$32 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$49, "ceil", [_p$31])) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
      return _M0FP36vectie14moondesk_2dweb6bridge3get(v_sorted, _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$48, "min", [_p$30, _p$32])));
    };
    const v_percentile = _p$28;
    const _p$29 = (v_name, v_timings, v_elapsed_ms) => {
      const _tmp$47 = { _0: "case", _1: v_name };
      const _tmp$48 = { _0: "requests", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_timings, "length") };
      const _tmp$49 = { _0: "p50_ms", _1: _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), [_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_percentile, [v_timings, 0.5]), "toFixed", [3])]) };
      const _tmp$50 = { _0: "p95_ms", _1: _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), [_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_percentile, [v_timings, 0.95]), "toFixed", [3])]) };
      const _tmp$51 = { _0: "p99_ms", _1: _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), [_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_percentile, [v_timings, 0.99]), "toFixed", [3])]) };
      const _tmp$52 = _M0FP36vectie14moondesk_2dweb6bridge6global("Number");
      const _p$30 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_timings, "length")) * _M0FP36vectie14moondesk_2dweb6bridge6number(1000);
      const _p$31 = _M0FP36vectie14moondesk_2dweb6bridge6number(_p$30) / _M0FP36vectie14moondesk_2dweb6bridge6number(v_elapsed_ms);
      return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$47, _tmp$48, _tmp$49, _tmp$50, _tmp$51, { _0: "throughput_rps", _1: _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$52, [_M0FP36vectie14moondesk_2dweb6bridge4call(_p$31, "toFixed", [1])]) }], 6));
    };
    const v_summary = _p$29;
    const v_moonclaw = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_moondesk = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _p$30 = "";
    const v_stderr = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p$30);
    const _p$31 = "";
    const v_moondesk_stderr = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p$31);
    const _bind$35 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
      const _bind$36 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_listen.val, [v_moon_gate]);
      let _tmp$47;
      if (_bind$36.$tag === 1) {
        const _ok = _bind$36;
        _tmp$47 = _ok._0;
      } else {
        return _bind$36;
      }
      const _bind$37 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$47, (_cont_param) => {
        let _err;
        _L: {
          const _bind$38 = _M0FP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs10initializeN16_2aasync__driverS878(_cont$2, new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__34(_cont_param, bindings, v_close, v_moondesk_root, v_moonclaw_root, v_moonclaw_bin, v_moondesk_bin, v_suite_root, v_app_data_root, v_control_path, v_daemon_info_path, v_instance_id, v_auth_token, v_moon_gate_requests, v_moon_gate, v_reserve_port, v_wait, v_summary, v_moonclaw, v_moondesk, v_stderr, v_moondesk_stderr, _cont$2, _err_cont$2));
          let _bind$39;
          if (_bind$38.$tag === 1) {
            const _ok = _bind$38;
            _bind$39 = _ok._0;
          } else {
            const _err$2 = _bind$38;
            _err = _err$2._0;
            break _L;
          }
          if (_bind$39 === undefined) {
            return;
          } else {
            const _Some = _bind$39;
            const _payload = _Some;
            _cont$2(_payload);
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$48;
      if (_bind$37.$tag === 1) {
        const _ok = _bind$37;
        _tmp$48 = _ok._0;
      } else {
        return _bind$37;
      }
      const _tmp$49 = _tmp$48;
      if (_tmp$49.$tag === 1) {
        const _Some = _tmp$49;
        const _payload = _Some._0;
        return _M0FP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs10initializeN16_2aasync__driverS878(_cont$2, new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1989State__34(_payload, bindings, v_close, v_moondesk_root, v_moonclaw_root, v_moonclaw_bin, v_moondesk_bin, v_suite_root, v_app_data_root, v_control_path, v_daemon_info_path, v_instance_id, v_auth_token, v_moon_gate_requests, v_moon_gate, v_reserve_port, v_wait, v_summary, v_moonclaw, v_moondesk, v_stderr, v_moondesk_stderr, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$36 = _M0FP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs10initializeN16_2aasync__driverS873(new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1668State__6(_cont_param, bindings, v_close, v_temporary_root, v_moon_gate, v_wait, v_moonclaw, v_moondesk, _cont, _err_cont));
        let _tmp$47;
        if (_bind$36.$tag === 1) {
          const _ok = _bind$36;
          _tmp$47 = _ok._0;
        } else {
          const _err$2 = _bind$36;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$48 = _tmp$47;
        if (_tmp$48.$tag === 1) {
          const _Some = _tmp$48;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _bind$36;
    if (_bind$35.$tag === 1) {
      const _ok = _bind$35;
      _bind$36 = _ok._0;
    } else {
      return _bind$35;
    }
    if (_bind$36 === undefined) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _Some = _bind$36;
      const _payload = _Some;
      return _M0FP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs10initializeN16_2aasync__driverS873(new _M0DTP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs83_24vectie_2fmoondesk_2dweb_2fbenchmark__moonclaw__moongate__route__mjs_2einitializeL5StateS1668State__6(_payload, bindings, v_close, v_temporary_root, v_moon_gate, v_wait, v_moonclaw, v_moondesk, _cont, _err_cont));
    }
  });
}

await _M0FP36vectie14moondesk_2dweb41benchmark__moonclaw__moongate__route__mjs10initialize({meta: import.meta, "assert": deskImport0["default"], "mkdtempSync": deskImport1["mkdtempSync"], "mkdirSync": deskImport1["mkdirSync"], "writeFileSync": deskImport1["writeFileSync"], "readFileSync": deskImport1["readFileSync"], "rmSync": deskImport1["rmSync"], "existsSync": deskImport1["existsSync"], "realpathSync": deskImport1["realpathSync"], "createServer": deskImport2["createServer"], "spawn": deskImport3["spawn"], "dirname": deskImport4["dirname"], "join": deskImport4["join"], "resolve": deskImport4["resolve"], "fileURLToPath": deskImport5["fileURLToPath"], "performance": deskImport6["performance"]});
