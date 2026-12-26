// Generated MoonBit module from ui/desk-web/mooncode_media_tools_runtime_js/module.mbt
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
function _M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS1888State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS1888State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS1888State__1(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS1888State__1.prototype.$tag = 1;
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS2488State__0(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS2488State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS2488State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS2488State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS3078State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS3078State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS30719_2adefer__try_2f165(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS30719_2adefer__try_2f165.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS3078State__2(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS3078State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS3128State__0(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS3128State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS3128State__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS3128State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS3128State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS3128State__2.prototype.$tag = 2;
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS2168State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS2168State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS1848State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS1848State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS2448State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS2448State__0.prototype.$tag = 0;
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
function _M0FP36vectie14moondesk_2dweb6bridge10invoke__if(target, args) {
  return _M0FP36vectie14moondesk_2dweb6bridge7present(target) ? _M0FP36vectie14moondesk_2dweb6bridge6invoke(target, args) : _M0FP36vectie14moondesk_2dweb6bridge7missing;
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
function _M0FP36vectie14moondesk_2dweb6bridge7checked(action) {
  return _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(action, undefined);
}
function _M0FP36vectie14moondesk_2dweb6bridge7invalid(error) {
  return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie14moondesk_2dweb6bridge7InvalidE3Err(new _M0DTPC15error5Error52vectie_2fmoondesk_2dweb_2fbridge_2eInvalid_2eInvalid(error));
}
function _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS817(_state) {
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
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS817(new _M0DTP36vectie14moondesk_2dweb6bridge42_24vectie_2fmoondesk_2dweb_2fbridge_2ewaitL5StateS2008State__0(_cont_param));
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
    return _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS817(new _M0DTP36vectie14moondesk_2dweb6bridge42_24vectie_2fmoondesk_2dweb_2fbridge_2ewaitL5StateS2008State__0(_payload));
  } else {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  }
}
function _M0FP36vectie14moondesk_2dweb6bridge6reject(error) {
  return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Promise"), "reject", [error]);
}
function _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS836(_state) {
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
          const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS836(new _M0DTP36vectie14moondesk_2dweb6bridge45_24vectie_2fmoondesk_2dweb_2fbridge_2epromiseL5StateS21412_2atry_2f151(_cont_param));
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
    return _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS836(new _M0DTP36vectie14moondesk_2dweb6bridge45_24vectie_2fmoondesk_2dweb_2fbridge_2epromiseL5StateS21412_2atry_2f151(_err));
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
function _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS866(_state) {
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
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS866(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS2298State__0(_cont_param));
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
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS866(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS22912_2atry_2f186(_cont_param));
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
      return _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS866(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS2298State__0(_payload));
    }
  }
  return _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS866(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS22912_2atry_2f186(_err));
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
function _M0FP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js10initializeN16_2aasync__driverS914(_state) {
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js10initializeN16_2aasync__driverS915(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_response = _State_0._2;
      const bindings = _State_0._1;
      const _cont_param = _State_0._0;
      const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_response, "ok"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$2)) {
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Error"), [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "error"), "message"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "error")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "message")), () => {
          const _p$3 = "Could not start provider voice. Check the selected provider configuration.";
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
      const _err_cont = _State_1._3;
      const _cont = _State_1._2;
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
          const _bind$5 = _M0FP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js10initializeN16_2aasync__driverS915(new _M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS1888State__0(_cont_param$2, bindings, _cont_param));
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
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS1888State__0(_payload, bindings, _cont_param);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js10initializeN16_2aasync__driverS916(_state) {
  const _State_0 = _state;
  const v_client = _State_0._4;
  const v_latest_answer = _State_0._3;
  const v_state = _State_0._2;
  const bindings = _State_0._1;
  const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtime"), v_client.val);
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$2)) {
    const _p$3 = "Voice session ended";
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "error", _1: _p$3 }], 1))));
  }
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document");
  const _p$3 = "[data-testid=\"mooncode-send\"]";
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$2, "querySelector", [_p$3]);
  let v_send;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    v_send = _ok._0;
  } else {
    return _bind$3;
  }
  const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_send);
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$4, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_send, "disabled")))) {
    const _p$5 = "draft";
    const _tmp$3 = { _0: "status", _1: _p$5 };
    const _p$6 = "Request added to draft. User needs to review and send it.";
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, { _0: "message", _1: _p$6 }], 2))));
  }
  const _tmp$3 = v_state.val;
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_latest_answer.val, []);
  let _tmp$4;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _tmp$4 = _ok._0;
  } else {
    return _bind$4;
  }
  _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "realtimeReplyBefore", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$4, "key"), () => {
    const _p$5 = "";
    return _p$5;
  }));
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_state.val, "realtimeWaiting", true);
  const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_send, "click", []);
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _ok._0;
  } else {
    return _bind$5;
  }
  const _p$5 = "running";
  const _tmp$5 = { _0: "status", _1: _p$5 };
  const _p$6 = "Coding task started in the chat. Results will follow when it completes.";
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, { _0: "message", _1: _p$6 }], 2))));
}
function _M0FP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js10initializeN16_2aasync__driverS917(_state) {
  const _State_0 = _state;
  const v_capture_token = _State_0._4;
  const v_stop_capture = _State_0._3;
  const v_status = _State_0._2;
  const v_state = _State_0._1;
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
    const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_capture_token.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "captureToken"));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$2)) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
    }
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_stop_capture.val, []);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$2 = v_status.val;
    let _tmp$3;
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_failure, "name");
    const _p$3 = "NotAllowedError";
    const _p$4 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$4, _p$3);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$4)) {
      const _p$5 = "Capture was cancelled or permission was not granted.";
      _tmp$3 = _p$5;
    } else {
      _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_failure, "message"), () => {
        const _p$5 = "Could not start capture.";
        return _p$5;
      });
    }
    const _tmp$5 = _tmp$3;
    const _p$5 = "error";
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$2, [_tmp$5, _p$5]);
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js10initializeN16_2aasync__driverS918(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_stream = _State_0._5;
      const v_kind = _State_0._4;
      const v_stop_capture = _State_0._3;
      const v_status = _State_0._2;
      const v_state = _State_0._1;
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "snapshot"), "disabled", false);
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_stream, "getVideoTracks", []);
      let _tmp$3;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$3, _M0FP36vectie14moondesk_2dweb6bridge4text(0));
      const _p$2 = "ended";
      const _p$3 = () => {
        const _p$4 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "stream"), v_stream);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$4)) {
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_stop_capture.val, []);
          const _tmp$5 = v_status.val;
          const _p$5 = "Capture stopped.";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$5, [_p$5]);
        }
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$4, "addEventListener", [_p$2, _p$3, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "once", _1: true }], 1))]);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$5 = v_status.val;
      let _tmp$6;
      const _p$4 = "screen";
      const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_kind, _p$4);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$5)) {
        const _p$6 = "your shared screen";
        _tmp$6 = _p$6;
      } else {
        const _p$6 = "your camera";
        _tmp$6 = _p$6;
      }
      const _p$6 = `Showing ${_M0FP36vectie14moondesk_2dweb6bridge4text(_tmp$6)}. Only frames you attach are sent with a message.`;
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$5, [_p$6]);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._10;
      const _cont = _State_1._9;
      const v_started_in = _State_1._8;
      const v_capture_token = _State_1._7;
      const v_kind = _State_1._6;
      const v_stop_capture = _State_1._5;
      const v_update_summary = _State_1._4;
      const v_status = _State_1._3;
      const v_context = _State_1._2;
      const v_state = _State_1._1;
      const _cont_param = _State_1._0;
      const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_capture_token.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "captureToken"));
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge11alternativeHRPC15error5Error(_p$2, () => {
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_context.val, []);
        let _tmp$3;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$3 = _ok._0;
        } else {
          return _bind$4;
        }
        const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_started_in, _tmp$3);
        return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_p$3);
      });
      let _tmp$3;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_tmp$3, () => {
        const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "shell"), "isConnected"));
        return _p$3;
      }))) {
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "getTracks", []);
        let _tmp$4;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$4 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$5 = _tmp$4;
        const _p$3 = (v_track) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_track, "stop", []);
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "forEach", [_p$3]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state.val, "stream", _cont_param);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state.val, "captureKind", v_kind);
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_update_summary.val, []);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "video"), "srcObject", _cont_param);
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "preview"), "hidden", false);
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "video"), "play", []);
      let _tmp$4;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$4 = _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$4, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$7 = _M0FP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js10initializeN16_2aasync__driverS918(new _M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS2488State__0(_cont_param$2, v_state, v_status, v_stop_capture, v_kind, _cont_param));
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
            _cont(_payload);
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
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS2488State__0(_payload, v_state, v_status, v_stop_capture, v_kind, _cont_param);
        continue;
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js10initializeN16_2aasync__driverS919(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$defer_try$47$165 = _state$2;
        const _defer = _$42$defer_try$47$165._1;
        const _err = _$42$defer_try$47$165._0;
        _defer();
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
            _defer$2();
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
          }
        } else {
          const _Err = _cont_param;
          const _failure = _Err._0;
          let _err$2;
          _L$2: {
            _L$3: {
              const _tmp$3 = v_status.val;
              const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_failure, "message"), () => {
                const _p$2 = "Could not attach this frame.";
                return _p$2;
              });
              const _p$2 = "error";
              const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [_tmp$4, _p$2]);
              if (_bind$3.$tag === 1) {
                const _ok = _bind$3;
                _ok._0;
              } else {
                const _err$3 = _bind$3;
                _err$2 = _err$3._0;
                break _L$3;
              }
              break _L$2;
            }
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS30719_2adefer__try_2f165(_err$2, _defer$2);
            continue _L;
          }
        }
        _defer$2();
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS3078State__0(_defer_result);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js10initializeN16_2aasync__driverS920(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_blob = _State_0._6;
        const v_selected_context = _State_0._5;
        const v_status = _State_0._4;
        const v_context = _State_0._3;
        const v_state = _State_0._2;
        const bindings = _State_0._1;
        const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_blob.val);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$2, () => {
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_blob.val, "size");
          const _p$3 = _M0FP36vectie14moondesk_2dweb6bridge6number(8) * _M0FP36vectie14moondesk_2dweb6bridge6number(1024);
          const _p$4 = _M0FP36vectie14moondesk_2dweb6bridge6number(_p$3) * _M0FP36vectie14moondesk_2dweb6bridge6number(1024);
          const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_tmp$3, _p$4, ">");
          return _p$5;
        }))) {
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Error");
          const _p$3 = "This frame is too large. Share a smaller window and try again.";
          const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$3, [_p$3]);
          let _tmp$4;
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _tmp$4 = _ok._0;
          } else {
            return _bind$3;
          }
          const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$4);
          let _tmp$5;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$5 = _ok._0;
          } else {
            return _bind$4;
          }
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$5));
        }
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_context.val, []);
        let _tmp$3;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_selected_context, _tmp$3);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$3)) {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
        }
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "captureKind"));
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Date"), []);
        let _tmp$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$5 = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "toISOString", []);
        let _tmp$6;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$6 = _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$7 = _tmp$6;
        const _p$4 = ":";
        const _p$5 = "-";
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$7, "replaceAll", [_p$4, _p$5]);
        let _tmp$8;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$8 = _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge4text(_tmp$8);
        let _tmp$10;
        const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_blob.val, "type");
        const _p$6 = "image/png";
        const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$11, _p$6);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$7)) {
          const _p$8 = "png";
          _tmp$10 = _p$8;
        } else {
          const _p$8 = "jpg";
          _tmp$10 = _p$8;
        }
        const _p$8 = `${_tmp$4}-${_tmp$9}.${_M0FP36vectie14moondesk_2dweb6bridge4text(_tmp$10)}`;
        const v_name = _p$8;
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "File"), [_M0FP36vectie14moondesk_2dweb6bridge4list([v_blob.val]), v_name, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "type", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_blob.val, "type") }], 1))]);
        let v_file;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          v_file = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "window");
        const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "CustomEvent");
        const _p$9 = "moondesk:code-images";
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$13, [_p$9, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "detail", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "files", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([v_file]) }, { _0: "source", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "captureKind") }], 2)) }], 1))]);
        let _tmp$14;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$14 = _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$12, "dispatchEvent", [_tmp$14]);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$15 = v_status.val;
        const _p$10 = "Frame attached to the image tray. Add your question, then send it.";
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$15, [_p$10]);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
      case 1: {
        const _State_1 = _state$2;
        const v_blob$2 = _State_1._6;
        const v_selected_context$2 = _State_1._5;
        const v_status$2 = _State_1._4;
        const v_context$2 = _State_1._3;
        const v_state$2 = _State_1._2;
        const bindings$2 = _State_1._1;
        const _cont_param = _State_1._0;
        v_blob$2.val = _cont_param;
        v_blob$2.val;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS3128State__0(undefined, bindings$2, v_state$2, v_context$2, v_status$2, v_selected_context$2, v_blob$2);
        continue _L;
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont = _State_2._8;
        const _cont = _State_2._7;
        const v_canvas = _State_2._6;
        const v_selected_context$3 = _State_2._5;
        const v_status$3 = _State_2._4;
        const v_context$3 = _State_2._3;
        const v_state$3 = _State_2._2;
        const bindings$3 = _State_2._1;
        const _cont_param$2 = _State_2._0;
        const v_blob$3 = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_cont_param$2);
        const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_blob$3.val);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$11)) {
          const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings$3, "Error");
          const _p$12 = "Could not capture the frame. Try again.";
          const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$16, [_p$12]);
          let _tmp$17;
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _tmp$17 = _ok._0;
          } else {
            return _bind$11;
          }
          const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$17);
          let _tmp$18;
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _tmp$18 = _ok._0;
          } else {
            return _bind$12;
          }
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$18));
        }
        const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_blob$3.val, "size");
        const _p$12 = _M0FP36vectie14moondesk_2dweb6bridge6number(8) * _M0FP36vectie14moondesk_2dweb6bridge6number(1024);
        const _p$13 = _M0FP36vectie14moondesk_2dweb6bridge6number(_p$12) * _M0FP36vectie14moondesk_2dweb6bridge6number(1024);
        const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_tmp$16, _p$13, ">");
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$14)) {
          const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings$3, "Promise");
          const _p$15 = (v_resolve) => {
            const _p$16 = "image/jpeg";
            return _M0FP36vectie14moondesk_2dweb6bridge4call(v_canvas, "toBlob", [v_resolve, _p$16, 0.9]);
          };
          const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$17, [_p$15]);
          let _tmp$18;
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _tmp$18 = _ok._0;
          } else {
            return _bind$11;
          }
          const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$18, (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$13 = _M0FP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js10initializeN16_2aasync__driverS920(new _M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS3128State__1(_cont_param$3, bindings$3, v_state$3, v_context$3, v_status$3, v_selected_context$3, v_blob$3));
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
                _cont(_payload);
                return;
              }
            }
            _err_cont(_err);
          }, _err_cont);
          let _tmp$19;
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _tmp$19 = _ok._0;
          } else {
            return _bind$12;
          }
          const _tmp$20 = _tmp$19;
          if (_tmp$20.$tag === 1) {
            const _Some = _tmp$20;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS3128State__1(_payload, bindings$3, v_state$3, v_context$3, v_status$3, v_selected_context$3, v_blob$3);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS3128State__0(undefined, bindings$3, v_state$3, v_context$3, v_status$3, v_selected_context$3, v_blob$3);
          continue _L;
        }
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js10initialize(bindings) {
  const v_state = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_recognition_class = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_composer = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_context = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_node = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_button = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_status = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_update_summary = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_stop_listening = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_stop_voice = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_stop_realtime = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_start_realtime = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_stop_capture = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_append_draft = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_latest_answer = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_speak = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_start_listening = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_start_capture = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_attach_frame = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_create_shell = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_install_moon_code_media_tools = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _p$2 = (v_tag, v_class_name, v_text) => {
    const v_element = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document"), "createElement", [v_tag]);
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_element, "className", v_class_name);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_text)) {
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_element, "textContent", v_text);
    }
    return v_element;
  };
  v_node.val = _p$2;
  const _p$3 = (v_label, v_action) => {
    const _tmp$2 = v_node.val;
    const _p$4 = "button";
    const _p$5 = "mooncode-media-button";
    const v_element = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$4, _p$5, v_label]);
    const _p$6 = "button";
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_element, "type", _p$6);
    const _p$7 = "click";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_element, "addEventListener", [_p$7, v_action]);
    const _p$8 = "mic";
    const _tmp$3 = { _0: "Dictate", _1: _p$8 };
    const _p$9 = "chat";
    const _tmp$4 = { _0: "Voice turns", _1: _p$9 };
    const _p$10 = "stop";
    const _tmp$5 = { _0: "Stop speaking", _1: _p$10 };
    const _p$11 = "browser";
    const _tmp$6 = { _0: "Share screen", _1: _p$11 };
    const _p$12 = "attach";
    const _tmp$7 = { _0: "Attach this frame", _1: _p$12 };
    const _p$13 = "stop";
    const _tmp$8 = { _0: "Stop capture", _1: _p$13 };
    const _p$14 = "mic";
    const _tmp$9 = { _0: "Start provider voice", _1: _p$14 };
    const _p$15 = "mic";
    const _tmp$10 = { _0: "Mute", _1: _p$15 };
    const _p$16 = "stop";
    const _tmp$11 = { _0: "Interrupt voice", _1: _p$16 };
    const _p$17 = "chat";
    const v_icon = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, _tmp$11, { _0: "Transcript to draft", _1: _p$17 }], 10)), _M0FP36vectie14moondesk_2dweb6bridge4text(v_label));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_icon)) {
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "setIconButton"), [v_element, v_icon, v_label]);
    }
    return v_element;
  };
  v_button.val = _p$3;
  const _p$4 = (v_message, arg_1) => {
    const v_severity = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => {
      const _p$5 = "info";
      return _p$5;
    });
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "status"), () => {
      const _p$5 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "status"), "textContent"), v_message);
      return _p$5;
    }))) {
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "status"), "textContent", v_message);
    }
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_state.val, "noticeSeverity", v_severity);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "status"))) {
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "status"), "dataset"), "severity", v_severity);
    }
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_update_summary.val, []);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_status.val = _p$4;
  const _p$5 = () => {
    const _p$6 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "summary"));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$6)) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const v_active = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtime"))) {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimePhase");
      const _p$7 = "connected";
      const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$7);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$8)) {
        let _tmp$3;
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeMuted"))) {
          const _p$9 = "Muted";
          _tmp$3 = _p$9;
        } else {
          const _p$9 = "Voice connected";
          _tmp$3 = _p$9;
        }
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_active, "push", [_tmp$3]);
      } else {
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimePhase");
        const _p$9 = "connecting";
        const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$9);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$10)) {
          const _p$11 = "Connecting";
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_active, "push", [_p$11]);
        } else {
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimePhase");
          const _p$11 = "reconnecting";
          const _p$12 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$4, _p$11);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$12)) {
            const _p$13 = "Reconnecting";
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_active, "push", [_p$13]);
          } else {
            const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimePhase");
            const _p$13 = "playback-blocked";
            const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$5, _p$13);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$14)) {
              const _p$15 = "Audio paused";
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_active, "push", [_p$15]);
            }
          }
        }
      }
    }
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "recognition"))) {
      const _p$7 = "Listening";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_active, "push", [_p$7]);
    } else {
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "speaking"))) {
        const _p$7 = "Speaking";
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_active, "push", [_p$7]);
      } else {
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "voice"))) {
          let _tmp$2;
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "waiting"))) {
            const _p$7 = "Waiting for answer";
            _tmp$2 = _p$7;
          } else {
            const _p$7 = "Voice turns on";
            _tmp$2 = _p$7;
          }
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_active, "push", [_tmp$2]);
        }
      }
    }
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "stream"))) {
      let _tmp$2;
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "captureKind");
      const _p$7 = "screen";
      const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$7);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$8)) {
        const _p$9 = "Screen shared";
        _tmp$2 = _p$9;
      } else {
        const _p$9 = "Camera on";
        _tmp$2 = _p$9;
      }
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_active, "push", [_tmp$2]);
    }
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "noticeSeverity");
    const _p$7 = "error";
    const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$7);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$8)) {
      const _p$9 = "Needs attention";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_active, "push", [_p$9]);
    }
    let _tmp$3;
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_active, "length"))) {
      const _p$9 = " · ";
      const _p$10 = ` · ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge4call(v_active, "join", [_p$9]))}`;
      _tmp$3 = _p$10;
    } else {
      const _p$9 = "";
      _tmp$3 = _p$9;
    }
    const _p$9 = `Voice & screen${_M0FP36vectie14moondesk_2dweb6bridge4text(_tmp$3)}`;
    const v_label = _p$9;
    let v_icon;
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "noticeSeverity");
    const _p$10 = "error";
    const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$4, _p$10);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$11)) {
      const _p$12 = "failed";
      v_icon = _p$12;
    } else {
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeMuted"))) {
        const _p$12 = "mic-off";
        v_icon = _p$12;
      } else {
        const _p$12 = "mic";
        v_icon = _p$12;
      }
    }
    const _p$12 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_icon)}:${_M0FP36vectie14moondesk_2dweb6bridge4text(v_label)}`;
    const v_signature = _p$12;
    const _p$13 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "summary"), "dataset"), "signature"), v_signature);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$13)) {
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "summary"), "dataset"), "signature", v_signature);
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "summary");
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "iconMarkup"), [v_icon]));
      let _tmp$7;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_active, "length"))) {
        const _p$14 = " · ";
        const _p$15 = `<span class=\"mooncode-media-indicator\">${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge4call(v_active, "join", [_p$14]))}</span>`;
        _tmp$7 = _p$15;
      } else {
        const _p$14 = "";
        _tmp$7 = _p$14;
      }
      const _p$14 = `${_tmp$6}${_M0FP36vectie14moondesk_2dweb6bridge4text(_tmp$7)}`;
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$5, "innerHTML", _p$14);
      const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "summary");
      const _p$15 = "aria-label";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "setAttribute", [_p$15, v_label]);
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "summary"), "title", v_label);
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "summary"), "dataset"), "tooltip", v_label);
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "summary"), "dataset"), "active", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "String"), [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Boolean"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_active, "length")])]));
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "summary"), "dataset"), "severity", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "noticeSeverity"), () => {
        const _p$16 = "info";
        return _p$16;
      }));
    }
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "screenButton"))) {
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "setIconButton");
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "screenButton");
      const _p$14 = "browser";
      let _tmp$7;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "stream"), () => {
        const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "captureKind");
        const _p$15 = "screen";
        const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$8, _p$15);
        return _p$16;
      }))) {
        const _p$15 = "Choose another screen";
        _tmp$7 = _p$15;
      } else {
        const _p$15 = "Share screen";
        _tmp$7 = _p$15;
      }
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$5, [_tmp$6, _p$14, _tmp$7, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "pressed", _1: _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Boolean"), [_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "stream"), () => {
        const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "captureKind");
        const _p$15 = "screen";
        const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$8, _p$15);
        return _p$16;
      })]) }], 1))]);
    }
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "cameraButton");
    const _p$14 = "aria-pressed";
    _M0FP36vectie14moondesk_2dweb6bridge10method__if(_tmp$5, "setAttribute", [_p$14, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "String"), [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Boolean"), [_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "stream"), () => {
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "captureKind");
      const _p$15 = "camera";
      const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$6, _p$15);
      return _p$16;
    })])])]);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "stopSpeaking"))) {
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "stopSpeaking");
      const _p$15 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "voice"));
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$6, "disabled", _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$15, () => {
        const _p$16 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "speaking"));
        return _p$16;
      }));
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_update_summary.val = _p$5;
  const _p$6 = () => {
    const v_recognition = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    v_recognition.val = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "recognition");
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_state.val, "recognition", _M0FP36vectie14moondesk_2dweb6bridge11null__value);
    _M0FP36vectie14moondesk_2dweb6bridge10method__if(v_recognition.val, "abort", []);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_update_summary.val, []);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "dictate"))) {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "setIconButton");
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "dictate");
      const _p$7 = "mic";
      const _p$8 = "Dictate into draft";
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_tmp$3, _p$7, _p$8, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "pressed", _1: false }], 1))]);
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_stop_listening.val = _p$6;
  const _p$7 = () => {
    _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "speechToken");
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_state.val, "speechToken", _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "speechToken"), 1));
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_state.val, "voice", false);
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_state.val, "waiting", false);
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_state.val, "speaking", false);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_stop_listening.val, []);
    _M0FP36vectie14moondesk_2dweb6bridge10method__if(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "window"), "speechSynthesis"), "cancel", []);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "voiceButton"))) {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "setIconButton");
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "voiceButton");
      const _p$8 = "chat";
      const _p$9 = "Start voice turns: send each phrase and read the answer";
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_tmp$3, _p$8, _p$9, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "pressed", _1: false }], 1))]);
    }
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_update_summary.val, []);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_stop_voice.val = _p$7;
  const _p$8 = () => {
    const v_realtime = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    v_realtime.val = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtime");
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_state.val, "realtime", _M0FP36vectie14moondesk_2dweb6bridge11null__value);
    _M0FP36vectie14moondesk_2dweb6bridge10method__if(v_realtime.val, "close", []);
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_state.val, "realtimeWaiting", false);
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_state.val, "realtimeMuted", false);
    const _tmp$2 = v_state.val;
    const _p$9 = "closed";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$2, "realtimePhase", _p$9);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeAudio"))) {
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeAudio"), "hidden", true);
    }
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeStart"))) {
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "setIconButton");
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeStart");
      const _p$10 = "mic";
      const _p$11 = "Start provider voice";
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_tmp$4, _p$10, _p$11, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "pressed", _1: false }], 1))]);
    }
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeMute"))) {
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeMute"), "disabled", true);
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "setIconButton");
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeMute");
      const _p$10 = "mic";
      const _p$11 = "Mute microphone";
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_tmp$4, _p$10, _p$11, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "pressed", _1: false }], 1))]);
    }
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeInterrupt"))) {
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeInterrupt"), "disabled", true);
    }
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_update_summary.val, []);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_stop_realtime.val = _p$8;
  const _p$9 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_workspace_id = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_client = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtime"))) {
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_stop_realtime.val, []);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$2 = v_status.val;
      const _p$10 = "Provider voice ended.";
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$2, [_p$10]);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
    }
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_composer.val, []);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge19checked__method__if(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$2, "value"), "trim", []);
    let _tmp$3;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$3 = _ok._0;
    } else {
      return _bind$4;
    }
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$3)) {
      const _tmp$4 = v_status.val;
      const _p$10 = "Send or clear your existing draft before starting provider voice.";
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$4, [_p$10]);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_composer.val, []);
      let _tmp$5;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$5 = _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "focus", []);
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _ok._0;
      } else {
        return _bind$7;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
    }
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_stop_voice.val, []);
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document");
    const _p$10 = "[data-testid=\"mooncode-center\"]";
    const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$4, "querySelector", [_p$10]);
    let v_root;
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      v_root = _ok._0;
    } else {
      return _bind$6;
    }
    v_workspace_id.val = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "dataset"), "workspaceId");
    const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_workspace_id.val);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$11)) {
      const _tmp$5 = v_status.val;
      const _p$12 = "Choose a Book before starting provider voice.";
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$5, [_p$12]);
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _ok._0;
      } else {
        return _bind$7;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
    }
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_state.val, "realtimeLines", _M0FP36vectie14moondesk_2dweb6bridge4list([]));
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeTranscript");
    const _p$12 = "";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$5, "textContent", _p$12);
    _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "transcriptToDraft"), "disabled", true);
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "MoonCodeRealtimeClient");
    const _tmp$7 = { _0: "audio", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeAudio") };
    const _p$13 = (v_signal) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
      const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document");
      const _p$14 = "[data-testid=\"mooncode-model-select\"]";
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$8, "querySelector", [_p$14]);
      let _tmp$9;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$9 = _ok._0;
      } else {
        return _bind$7;
      }
      const v_model = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$9, "value"), () => {
        const _p$15 = "";
        return _p$15;
      });
      const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "fetch");
      const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "encodeURIComponent"), [v_workspace_id.val]);
      let _tmp$11;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$11 = _ok._0;
      } else {
        return _bind$8;
      }
      const _p$15 = `/api/mooncode/workspaces/${_M0FP36vectie14moondesk_2dweb6bridge4text(_tmp$11)}/realtime-session`;
      const _p$16 = "POST";
      const _tmp$12 = { _0: "method", _1: _p$16 };
      const _p$17 = "application/json";
      const _tmp$13 = { _0: "headers", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "Content-Type", _1: _p$17 }], 1)) };
      const _tmp$14 = { _0: "signal", _1: v_signal };
      const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "JSON");
      const _tmp$16 = { _0: "session_id", _1: _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "dataset"), "sessionId"), () => {
        const _p$18 = "";
        return _p$18;
      }) };
      const _tmp$17 = { _0: "model", _1: v_model };
      const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeModel"), "value"), "trim", []);
      let _tmp$18;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$18 = _ok._0;
      } else {
        return _bind$9;
      }
      const _tmp$19 = { _0: "realtime_model", _1: _M0FP36vectie14moondesk_2dweb6bridge11alternative(_tmp$18, () => {
        const _p$18 = "gpt-realtime";
        return _p$18;
      }) };
      const _p$18 = "marin";
      const _tmp$20 = { _0: "voice", _1: _p$18 };
      const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_latest_answer.val, []);
      let _tmp$21;
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _tmp$21 = _ok._0;
      } else {
        return _bind$10;
      }
      const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$21, "text");
      const _p$19 = -_M0FP36vectie14moondesk_2dweb6bridge6number(12000);
      const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge19checked__method__if(_tmp$22, "slice", [_p$19]);
      let _tmp$23;
      if (_bind$11.$tag === 1) {
        const _ok = _bind$11;
        _tmp$23 = _ok._0;
      } else {
        return _bind$11;
      }
      const _p$20 = `You are a spoken coding companion in MoonDesk. For repository investigation or edits, use send_coding_request; actual work happens in the coding chat. Do not claim work is complete until the chat result is provided. Latest chat answer:\n${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_tmp$23, () => {
        const _p$21 = "(new chat)";
        return _p$21;
      }))}`;
      const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$15, "stringify", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$16, _tmp$17, _tmp$19, _tmp$20, { _0: "context", _1: _p$20 }], 5))]);
      let _tmp$24;
      if (_bind$12.$tag === 1) {
        const _ok = _bind$12;
        _tmp$24 = _ok._0;
      } else {
        return _bind$12;
      }
      const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$10, [_p$15, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$12, _tmp$13, _tmp$14, { _0: "body", _1: _tmp$24 }], 4))]);
      let _tmp$25;
      if (_bind$13.$tag === 1) {
        const _ok = _bind$13;
        _tmp$25 = _ok._0;
      } else {
        return _bind$13;
      }
      const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$25, (_cont_param) => {
        let _err;
        _L: {
          const _bind$15 = _M0FP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js10initializeN16_2aasync__driverS915(new _M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS1888State__1(_cont_param, bindings, _cont$2, _err_cont$2));
          let _tmp$26;
          if (_bind$15.$tag === 1) {
            const _ok = _bind$15;
            _tmp$26 = _ok._0;
          } else {
            const _err$2 = _bind$15;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$27 = _tmp$26;
          if (_tmp$27.$tag === 1) {
            const _Some = _tmp$27;
            const _payload = _Some._0;
            _cont$2(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$26;
      if (_bind$14.$tag === 1) {
        const _ok = _bind$14;
        _tmp$26 = _ok._0;
      } else {
        return _bind$14;
      }
      const _tmp$27 = _tmp$26;
      if (_tmp$27.$tag === 1) {
        const _Some = _tmp$27;
        const _payload = _Some._0;
        return _M0FP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js10initializeN16_2aasync__driverS915(new _M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS1888State__1(_payload, bindings, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    const _tmp$8 = { _0: "createSession", _1: _p$13 };
    const _p$14 = (v_phase, v_message) => {
      const _p$15 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtime"), v_client.val);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$15)) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state.val, "realtimePhase", v_phase);
      const _p$16 = "error";
      const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_phase, _p$16);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$17)) {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_stop_realtime.val, []);
        const _tmp$9 = v_status.val;
        const _p$18 = "error";
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [v_message, _p$18]);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const _p$18 = "Connecting provider voice…";
      const _tmp$9 = { _0: "connecting", _1: _p$18 };
      const _p$19 = "Provider voice connected. Speak naturally; coding requests run in this chat.";
      const _tmp$10 = { _0: "connected", _1: _p$19 };
      const _p$20 = "Voice connection interrupted. Waiting for the network…";
      const _tmp$11 = { _0: "reconnecting", _1: _p$20 };
      const _p$21 = "Press Play voice to enable audio playback.";
      const v_labels = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$9, _tmp$10, _tmp$11, { _0: "playback-blocked", _1: _p$21 }], 4));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_labels, _M0FP36vectie14moondesk_2dweb6bridge4text(v_phase)), () => v_message))) {
        const _tmp$12 = v_status.val;
        const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge11alternative(v_message, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_labels, _M0FP36vectie14moondesk_2dweb6bridge4text(v_phase)));
        let _tmp$14;
        const _p$22 = "notice";
        const _p$23 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_phase, _p$22);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$23)) {
          const _p$24 = "error";
          _tmp$14 = _p$24;
        } else {
          const _p$24 = "info";
          _tmp$14 = _p$24;
        }
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$12, [_tmp$13, _tmp$14]);
      }
      const _p$22 = "connected";
      const _p$23 = "playback-blocked";
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$22, _p$23]), "includes", [v_phase]))) {
        _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeAudio"), "hidden", false);
      }
      const _p$24 = "connected";
      const _p$25 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_phase, _p$24);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$25)) {
        _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeMute"), "disabled", false);
        _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeInterrupt"), "disabled", false);
      }
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_update_summary.val, []);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$9 = { _0: "onState", _1: _p$14 };
    const _p$15 = (v_speaker, v_text, v_id) => {
      const _p$16 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_text);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$16, () => {
        const _p$17 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtime"), v_client.val);
        return _p$17;
      }))) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeLines");
      const _p$17 = (v_line) => {
        const _p$18 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_line, "id"), v_id);
        return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$18, () => {
          const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_line, "speaker"), v_speaker);
          return _p$19;
        });
      };
      const v_existing = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "find", [_p$17]);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_existing)) {
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_existing, "text", v_text);
      } else {
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeLines"), "push", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "speaker", _1: v_speaker }, { _0: "text", _1: v_text }, { _0: "id", _1: v_id }], 3))]);
      }
      const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeTranscript");
      const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeLines");
      const _p$18 = (v_line) => {
        const _p$19 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_line, "speaker"))}: ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_line, "text"))}`;
        return _p$19;
      };
      const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$12, "map", [_p$18]);
      const _p$19 = "\n";
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$11, "textContent", _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$13, "join", [_p$19]));
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "transcriptToDraft"), "disabled", false);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$10 = { _0: "onTranscript", _1: _p$15 };
    const _p$16 = (v_request) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
      const _p$17 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtime"), v_client.val);
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge11alternativeHRPC15error5Error(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$17, () => {
        const _p$18 = _M0FP36vectie14moondesk_2dweb6bridge4kind(v_request);
        const _p$19 = "string";
        const _p$20 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_p$18, _p$19);
        return _p$20;
      }), () => {
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_request, "trim", []);
        let _tmp$11;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$11 = _ok._0;
        } else {
          return _bind$8;
        }
        const _p$18 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$11);
        return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_p$18);
      });
      let _tmp$11;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$11 = _ok._0;
      } else {
        return _bind$7;
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$11)) {
        const _p$18 = "No coding request provided";
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "error", _1: _p$18 }], 1))));
      }
      const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge11alternativeHRPC15error5Error(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeWaiting"), () => {
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_composer.val, []);
        let _tmp$12;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$12 = _ok._0;
        } else {
          return _bind$9;
        }
        return _M0FP36vectie14moondesk_2dweb6bridge19checked__method__if(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$12, "value"), "trim", []);
      });
      let _tmp$12;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$12 = _ok._0;
      } else {
        return _bind$8;
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$12)) {
        const _p$18 = "A coding request or user draft is already in progress. Ask the user to review it first.";
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "error", _1: _p$18 }], 1))));
      }
      const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_append_draft.val, [v_request]);
      let _tmp$13;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$13 = _ok._0;
      } else {
        return _bind$9;
      }
      const _p$18 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$13);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$18)) {
        const _p$19 = "The coding chat is no longer available";
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "error", _1: _p$19 }], 1))));
      }
      const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Promise");
      const _p$19 = (v_resolve) => _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "requestAnimationFrame"), [v_resolve]);
      const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$14, [_p$19]);
      let _tmp$15;
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _tmp$15 = _ok._0;
      } else {
        return _bind$10;
      }
      const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$15, (_cont_param) => {
        let _err;
        _L: {
          const _bind$12 = _M0FP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js10initializeN16_2aasync__driverS916(new _M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS2168State__0(_cont_param, bindings, v_state, v_latest_answer, v_client));
          let _tmp$16;
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _tmp$16 = _ok._0;
          } else {
            const _err$2 = _bind$12;
            _err = _err$2._0;
            break _L;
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
        return _M0FP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js10initializeN16_2aasync__driverS916(new _M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS2168State__0(_payload, bindings, v_state, v_latest_answer, v_client));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$6, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, _tmp$8, _tmp$9, _tmp$10, { _0: "onCodingRequest", _1: _p$16 }], 5))]);
    let _tmp$11;
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      _tmp$11 = _ok._0;
    } else {
      return _bind$7;
    }
    v_client.val = _tmp$11;
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_state.val, "realtime", v_client.val);
    const _tmp$12 = v_state.val;
    const _p$17 = "connecting";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$12, "realtimePhase", _p$17);
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "setIconButton");
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeStart");
    const _p$18 = "stop";
    const _p$19 = "End provider voice";
    const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$13, [_tmp$14, _p$18, _p$19, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "pressed", _1: true }], 1))]);
    if (_bind$8.$tag === 1) {
      const _ok = _bind$8;
      _ok._0;
    } else {
      return _bind$8;
    }
    _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeMute"), "disabled", true);
    _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeInterrupt"), "disabled", true);
    const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_update_summary.val, []);
    if (_bind$9.$tag === 1) {
      const _ok = _bind$9;
      _ok._0;
    } else {
      return _bind$9;
    }
    const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_client.val, "start", []);
    let _tmp$15;
    if (_bind$10.$tag === 1) {
      const _ok = _bind$10;
      _tmp$15 = _ok._0;
    } else {
      return _bind$10;
    }
    const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$15, (_cont_param) => {
      let _err;
      _L: {
        const _bind$12 = _M0FP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js10initializeN16_2aasync__driverS914(new _M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS1848State__0(_cont_param));
        let _tmp$16;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$16 = _ok._0;
        } else {
          const _err$2 = _bind$12;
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
      return _M0FP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js10initializeN16_2aasync__driverS914(new _M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS1848State__0(_payload));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_start_realtime.val = _p$9;
  const _p$10 = () => {
    _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "captureToken");
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_state.val, "captureToken", _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "captureToken"), 1));
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge10method__if(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "stream"), "getTracks", []);
    const _p$11 = (v_track) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_track, "stop", []);
    _M0FP36vectie14moondesk_2dweb6bridge10method__if(_tmp$2, "forEach", [_p$11]);
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_state.val, "stream", _M0FP36vectie14moondesk_2dweb6bridge11null__value);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "video"))) {
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "video"), "srcObject", _M0FP36vectie14moondesk_2dweb6bridge11null__value);
    }
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "preview"))) {
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "preview"), "hidden", true);
    }
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "snapshot"))) {
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "snapshot"), "disabled", true);
    }
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_update_summary.val, []);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_stop_capture.val = _p$10;
  const _p$11 = (v_text) => {
    const v_field = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_composer.val, []);
    const _p$12 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_field);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$12, () => {
      const _p$13 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_context.val, []), _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "context"));
      return _p$13;
    }))) {
      return false;
    }
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_field, "value"));
    let _tmp$3;
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_field, "value"), "trim", []))) {
      const _p$13 = "\n";
      _tmp$3 = _p$13;
    } else {
      const _p$13 = "";
      _tmp$3 = _p$13;
    }
    const _p$13 = `${_tmp$2}${_M0FP36vectie14moondesk_2dweb6bridge4text(_tmp$3)}${_M0FP36vectie14moondesk_2dweb6bridge4text(v_text)}`;
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_field, "value", _p$13);
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "InputEvent");
    const _p$14 = "input";
    const _tmp$5 = { _0: "bubbles", _1: true };
    const _tmp$6 = { _0: "composed", _1: true };
    const _p$15 = "insertText";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_field, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$14, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, _tmp$6, { _0: "inputType", _1: _p$15 }, { _0: "data", _1: v_text }], 4))])]);
    return true;
  };
  v_append_draft.val = _p$11;
  const _p$12 = () => {
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Array");
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document");
    const _p$13 = ".mooncode-message[data-role=\"assistant\"]";
    const v_messages = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "from", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "querySelectorAll", [_p$13])])]));
    const _p$14 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
    const v_message = _M0FP36vectie14moondesk_2dweb6bridge4call(v_messages, "at", [_p$14]);
    const _p$15 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_message);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$15)) {
      return _M0FP36vectie14moondesk_2dweb6bridge11null__value;
    }
    const _p$16 = ".mooncode-message-body";
    const v_body = _M0FP36vectie14moondesk_2dweb6bridge4call(v_message, "querySelector", [_p$16]);
    const v_text = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge10method__if(_M0FP36vectie14moondesk_2dweb6bridge3get(v_body, "innerText"), "trim", []), () => _M0FP36vectie14moondesk_2dweb6bridge10method__if(_M0FP36vectie14moondesk_2dweb6bridge3get(v_body, "textContent"), "trim", [])), () => {
      const _p$17 = "";
      return _p$17;
    });
    const _p$17 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_message, "dataset"), "commandId"), () => {
      const _p$18 = "";
      return _p$18;
    }))}:${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_message, "dataset"), "clientTurnId"), () => {
      const _p$18 = "";
      return _p$18;
    }))}`;
    const v_identity = _p$17;
    const _tmp$4 = { _0: "text", _1: v_text };
    const _tmp$5 = { _0: "status", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_message, "dataset"), "status") };
    let _tmp$6;
    const _p$18 = ":";
    const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_identity, _p$18);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$19)) {
      _tmp$6 = v_text;
    } else {
      _tmp$6 = v_identity;
    }
    return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, { _0: "key", _1: _tmp$6 }], 3));
  };
  v_latest_answer.val = _p$12;
  const _p$13 = (v_text, v_after) => {
    const v_next = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _p$14 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "window"), "speechSynthesis"));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$14, () => {
      const _p$15 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "window"), "SpeechSynthesisUtterance"));
      return _p$15;
    }))) {
      const _tmp$2 = v_status.val;
      const _p$15 = "Read aloud is not available in this browser.";
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$15]);
      _M0FP36vectie14moondesk_2dweb6bridge10invoke__if(v_after, []);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_stop_listening.val, []);
    const v_token = _M0FP36vectie14moondesk_2dweb6bridge3put(v_state.val, "speechToken", _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "speechToken"), 1));
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_state.val, "speaking", true);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "window"), "speechSynthesis"), "cancel", []);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "RegExp");
    const _p$15 = "[^.!?。！？\\n]+[.!?。！？\\n]*";
    const _p$16 = "g";
    const v_chunks = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(v_text, "match", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$15, _p$16])]), () => _M0FP36vectie14moondesk_2dweb6bridge4list([v_text]));
    const v_index = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _p$17 = () => {
      const _p$18 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_token, _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "speechToken"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$18)) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_index.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v_chunks, "length"), ">=");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$19)) {
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state.val, "speaking", false);
        const _tmp$3 = v_status.val;
        const _p$20 = "Finished reading.";
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_p$20]);
        _M0FP36vectie14moondesk_2dweb6bridge10invoke__if(v_after, []);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "SpeechSynthesisUtterance");
      const prior = v_index.val;
      v_index.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, 1);
      v_index.val;
      const v_utterance = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$3, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_chunks, _M0FP36vectie14moondesk_2dweb6bridge4text(prior))]);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_utterance, "lang", _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "language"), "value"));
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_utterance, "onend", v_next.val);
      const _p$20 = () => {
        const _p$21 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_token, _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "speechToken"));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$21)) {
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_stop_voice.val, []);
          const _tmp$4 = v_status.val;
          const _p$22 = "Reading stopped.";
          const _p$23 = "error";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [_p$22, _p$23]);
        }
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_utterance, "onerror", _p$20);
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "window"), "speechSynthesis"), "speak", [v_utterance]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    v_next.val = _p$17;
    const _tmp$3 = v_status.val;
    const _p$18 = "Reading the answer aloud…";
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_p$18]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_next.val, []);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_speak.val = _p$13;
  const _p$14 = () => {
    const v__recognition = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_recognition_class.val, []);
    const _p$15 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v__recognition);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$15)) {
      const _tmp$2 = v_status.val;
      const _p$16 = "Dictation is not supported in this browser. You can still attach screen or camera images.";
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$16]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_stop_listening.val, []);
    _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "speechToken");
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_state.val, "speechToken", _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "speechToken"), 1));
    _M0FP36vectie14moondesk_2dweb6bridge10method__if(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "window"), "speechSynthesis"), "cancel", []);
    const v_recognition = _M0FP36vectie14moondesk_2dweb6bridge9construct(v__recognition, []);
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_state.val, "recognition", v_recognition);
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_recognition, "lang", _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "language"), "value"));
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_recognition, "continuous", false);
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_recognition, "interimResults", true);
    const _p$16 = "";
    const v_final_text = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p$16);
    const _p$17 = (v_event) => {
      const _p$18 = "";
      let v_interim = _p$18;
      let v_index = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "resultIndex");
      while (true) {
        const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_index, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "results"), "length"), "<");
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$19)) {
          const v_text = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "results"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_index)), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "transcript");
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "results"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_index)), "isFinal"))) {
            v_final_text.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_final_text.val, v_text);
            v_final_text.val;
          } else {
            v_interim = _M0FP36vectie14moondesk_2dweb6bridge3add(v_interim, v_text);
            v_interim;
          }
          v_index = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index, 1);
          v_index;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "transcript"), "textContent", _M0FP36vectie14moondesk_2dweb6bridge3add(v_final_text.val, v_interim));
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_recognition, "onresult", _p$17);
    const _p$18 = (v_event) => {
      const _p$19 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "recognition"), v_recognition);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$19, () => {
        const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "error");
        const _p$20 = "aborted";
        const _p$21 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$20);
        return _p$21;
      }))) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_stop_voice.val, []);
      const _tmp$2 = v_status.val;
      let _tmp$3;
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "error");
      const _p$20 = "not-allowed";
      const _p$21 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$4, _p$20);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$21)) {
        const _p$22 = "Microphone access was not granted. Enable it in browser settings and try again.";
        _tmp$3 = _p$22;
      } else {
        const _p$22 = `Dictation stopped: ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "error"))}. You can try again.`;
        _tmp$3 = _p$22;
      }
      const _tmp$5 = _tmp$3;
      const _p$22 = "error";
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_tmp$5, _p$22]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_recognition, "onerror", _p$18);
    const _p$19 = () => {
      const _p$20 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "recognition"), v_recognition);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$20)) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state.val, "recognition", _M0FP36vectie14moondesk_2dweb6bridge11null__value);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_update_summary.val, []);
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "setIconButton");
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "dictate");
      const _p$21 = "mic";
      const _p$22 = "Dictate into draft";
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_tmp$3, _p$21, _p$22, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "pressed", _1: false }], 1))]);
      const v_text = _M0FP36vectie14moondesk_2dweb6bridge4call(v_final_text.val, "trim", []);
      const _p$23 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_text);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$23)) {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_stop_voice.val, []);
        const _tmp$4 = v_status.val;
        const _p$24 = "No speech detected. Press Dictate to try again.";
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [_p$24]);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const _p$24 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_append_draft.val, [v_text]));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$24)) {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_stop_voice.val, []);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const _p$25 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "voice"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$25)) {
        const _tmp$4 = v_status.val;
        const _p$26 = "Dictation added to your draft. Review and send when ready.";
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [_p$26]);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "requestAnimationFrame");
      const _p$26 = () => {
        const _p$27 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "voice"));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$27)) {
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        }
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document");
        const _p$28 = "[data-testid=\"mooncode-send\"]";
        const v_send = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "querySelector", [_p$28]);
        const _p$29 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_send);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$29, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_send, "disabled")))) {
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_stop_voice.val, []);
          const _tmp$6 = v_status.val;
          const _p$30 = "Your voice message is in the draft. Review and send when ready.";
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [_p$30]);
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state.val, "replyBefore", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_latest_answer.val, []), "key"), () => {
          const _p$30 = "";
          return _p$30;
        }));
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state.val, "waiting", true);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_send, "click", []);
        const _tmp$6 = v_status.val;
        const _p$30 = "Waiting for the answer. Voice turns will read it aloud, then listen again.";
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [_p$30]);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [_p$26]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_recognition, "onend", _p$19);
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_recognition, "start", []);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_update_summary.val, []);
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "setIconButton");
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "dictate");
      const _p$20 = "mic";
      const _p$21 = "Stop dictation";
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_tmp$3, _p$20, _p$21, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "pressed", _1: true }], 1))]);
      const _tmp$4 = v_status.val;
      let _tmp$5;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "voice"))) {
        const _p$22 = "Listening. Your next phrase will be sent when you finish speaking.";
        _tmp$5 = _p$22;
      } else {
        const _p$22 = "Listening. Your words will be added to the draft for review.";
        _tmp$5 = _p$22;
      }
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [_tmp$5]);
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
    } else {
      const _Err = _bind$3;
      const _failure = _Err._0;
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_stop_voice.val, []);
      const _tmp$2 = v_status.val;
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_failure, "message"), () => {
        const _p$20 = "Could not start dictation.";
        return _p$20;
      });
      const _p$20 = "error";
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_tmp$3, _p$20]);
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_start_listening.val = _p$14;
  const _p$15 = (v_kind) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_capture_token = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_stop_capture.val, []);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    v_capture_token.val = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "captureToken");
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
      const v_media = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "navigator"), "mediaDevices");
      const _p$16 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_media);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$16, () => {
        const _p$17 = "screen";
        const _p$18 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_kind, _p$17);
        return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$18, () => {
          const _p$19 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_media, "getDisplayMedia"));
          return _p$19;
        });
      }))) {
        const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Error");
        const _p$17 = "Screen sharing is not supported in this browser. Attach a screenshot instead.";
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$2, [_p$17]);
        let _tmp$3;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$3 = _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$3);
        let _tmp$4;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$4 = _ok._0;
        } else {
          return _bind$6;
        }
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$4));
      }
      const _p$17 = "camera";
      const _p$18 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_kind, _p$17);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$18, () => {
        const _p$19 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_media, "getUserMedia"));
        return _p$19;
      }))) {
        const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Error");
        const _p$19 = "Camera capture is not supported in this browser. Attach a photo instead.";
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$2, [_p$19]);
        let _tmp$3;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$3 = _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$3);
        let _tmp$4;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$4 = _ok._0;
        } else {
          return _bind$6;
        }
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$4));
      }
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_context.val, []);
      let v_started_in;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        v_started_in = _ok._0;
      } else {
        return _bind$5;
      }
      const _p$19 = "screen";
      const _p$20 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_kind, _p$19);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$20)) {
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_media, "getDisplayMedia", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "video", _1: true }, { _0: "audio", _1: false }], 2))]);
        let _tmp$2;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$2 = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$2, (_cont_param) => {
          let _err;
          _L: {
            const _bind$8 = _M0FP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js10initializeN16_2aasync__driverS918(new _M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS2488State__1(_cont_param, v_state, v_context, v_status, v_update_summary, v_stop_capture, v_kind, v_capture_token, v_started_in, _cont$2, _err_cont$2));
            let _bind$9;
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              _bind$9 = _ok._0;
            } else {
              const _err$2 = _bind$8;
              _err = _err$2._0;
              break _L;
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
        let _tmp$3;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$3 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          return _M0FP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js10initializeN16_2aasync__driverS918(new _M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS2488State__1(_payload, v_state, v_context, v_status, v_update_summary, v_stop_capture, v_kind, v_capture_token, v_started_in, _cont$2, _err_cont$2));
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      } else {
        const _p$21 = "environment";
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_media, "getUserMedia", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "video", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "facingMode", _1: _p$21 }], 1)) }, { _0: "audio", _1: false }], 2))]);
        let _tmp$2;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$2 = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$2, (_cont_param) => {
          let _err;
          _L: {
            const _bind$8 = _M0FP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js10initializeN16_2aasync__driverS918(new _M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS2488State__1(_cont_param, v_state, v_context, v_status, v_update_summary, v_stop_capture, v_kind, v_capture_token, v_started_in, _cont$2, _err_cont$2));
            let _bind$9;
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              _bind$9 = _ok._0;
            } else {
              const _err$2 = _bind$8;
              _err = _err$2._0;
              break _L;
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
        let _tmp$3;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$3 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          return _M0FP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js10initializeN16_2aasync__driverS918(new _M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS2488State__1(_payload, v_state, v_context, v_status, v_update_summary, v_stop_capture, v_kind, v_capture_token, v_started_in, _cont$2, _err_cont$2));
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js10initializeN16_2aasync__driverS917(new _M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS2448State__0(_cont_param, v_state, v_status, v_stop_capture, v_capture_token));
        let _tmp$2;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$5;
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
      return _M0FP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js10initializeN16_2aasync__driverS917(new _M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS2448State__0(_payload, v_state, v_status, v_stop_capture, v_capture_token));
    }
  });
  v_start_capture.val = _p$15;
  const _p$16 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_video = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _p$17 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "stream"));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$17, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "busyCapture")))) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
    }
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document");
    const _p$18 = "[data-testid=\"mooncode-image-file-input\"]";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$2, "querySelector", [_p$18]);
    let v_input;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_input = _ok._0;
    } else {
      return _bind$3;
    }
    const _p$19 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_input);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$19, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_input, "disabled")))) {
      const _tmp$3 = v_status.val;
      const _p$20 = "The image tray is full or a message is sending. Remove an image or wait, then attach the frame.";
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [_p$20]);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
    }
    v_video.val = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "video");
    const _p$20 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_video.val, "videoWidth"));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$20, () => {
      const _p$21 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_video.val, "videoHeight"));
      return _p$21;
    }))) {
      const _tmp$3 = v_status.val;
      const _p$21 = "Waiting for the first video frame…";
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [_p$21]);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_context.val, []);
    let v_selected_context;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      v_selected_context = _ok._0;
    } else {
      return _bind$4;
    }
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_state.val, "busyCapture", true);
    const _defer = () => {
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state.val, "busyCapture", false);
    };
    let _err;
    _L: {
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Math");
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6number(2560);
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Math"), "max", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_video.val, "videoWidth"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_video.val, "videoHeight")]);
        let _tmp$5;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$5 = _ok._0;
        } else {
          return _bind$6;
        }
        const _p$21 = _tmp$4 / _M0FP36vectie14moondesk_2dweb6bridge6number(_tmp$5);
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$3, "min", [1, _p$21]);
        let v_scale;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          v_scale = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document");
        const _p$22 = "canvas";
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "createElement", [_p$22]);
        let v_canvas;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          v_canvas = _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Math");
        const _p$23 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_video.val, "videoWidth")) * _M0FP36vectie14moondesk_2dweb6bridge6number(v_scale);
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$7, "round", [_p$23]);
        let _tmp$8;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$8 = _ok._0;
        } else {
          return _bind$9;
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_canvas, "width", _tmp$8);
        const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Math");
        const _p$24 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_video.val, "videoHeight")) * _M0FP36vectie14moondesk_2dweb6bridge6number(v_scale);
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$9, "round", [_p$24]);
        let _tmp$10;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$10 = _ok._0;
        } else {
          return _bind$10;
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_canvas, "height", _tmp$10);
        const _p$25 = "2d";
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_canvas, "getContext", [_p$25]);
        let _tmp$11;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$11 = _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$11, "drawImage", [v_video.val, 0, 0, _M0FP36vectie14moondesk_2dweb6bridge3get(v_canvas, "width"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_canvas, "height")]);
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Promise");
        const _p$26 = (v_resolve) => {
          const _p$27 = "image/png";
          return _M0FP36vectie14moondesk_2dweb6bridge4call(v_canvas, "toBlob", [v_resolve, _p$27]);
        };
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$12, [_p$26]);
        let _tmp$13;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$13 = _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$13, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$15 = _M0FP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js10initializeN16_2aasync__driverS920(new _M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS3128State__2(_cont_param, bindings, v_state, v_context, v_status, v_selected_context, v_canvas, _cont$2, _err_cont$2));
            let _bind$16;
            if (_bind$15.$tag === 1) {
              const _ok = _bind$15;
              _bind$16 = _ok._0;
            } else {
              const _err$3 = _bind$15;
              _err$2 = _err$3._0;
              break _L$2;
            }
            if (_bind$16 === undefined) {
              return;
            } else {
              const _Some = _bind$16;
              const _payload = _Some;
              _cont$2(_payload);
              return;
            }
          }
          _err_cont$2(_err$2);
        }, _err_cont$2);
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
          return _M0FP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js10initializeN16_2aasync__driverS920(new _M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS3128State__2(_payload, bindings, v_state, v_context, v_status, v_selected_context, v_canvas, _cont$2, _err_cont$2));
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }, (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$6 = _M0FP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js10initializeN16_2aasync__driverS919(new _M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS3078State__2(_cont_param, v_status, _defer));
          let _tmp$3;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$3 = _ok._0;
          } else {
            const _err$3 = _bind$6;
            _err$2 = _err$3._0;
            break _L$2;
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
        _err_cont(_err$2);
      }, (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$6 = _M0FP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js10initializeN16_2aasync__driverS919(new _M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS30719_2adefer__try_2f165(_cont_param, _defer));
          let _tmp$3;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$3 = _ok._0;
          } else {
            const _err$3 = _bind$6;
            _err$2 = _err$3._0;
            break _L$2;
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
        _err_cont(_err$2);
      });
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
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      } else {
        const _Some = _bind$6;
        const _payload = _Some;
        return _M0FP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js10initializeN16_2aasync__driverS919(new _M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS3078State__2(_payload, v_status, _defer));
      }
    }
    return _M0FP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js10initializeN16_2aasync__driverS919(new _M0DTP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js77_24vectie_2fmoondesk_2dweb_2fmooncode__media__tools__runtime__js_2einitializeL5StateS30719_2adefer__try_2f165(_err, _defer));
  });
  v_attach_frame.val = _p$16;
  const _p$17 = () => {
    const _tmp$2 = v_node.val;
    const _p$18 = "details";
    const _p$19 = "mooncode-media-tools";
    const v_shell = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$18, _p$19]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_shell, "dataset");
    const _p$20 = "mooncode-media-tools";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "testid", _p$20);
    const _tmp$4 = v_state.val;
    const _tmp$5 = v_node.val;
    const _p$21 = "summary";
    const _p$22 = "mooncode-media-disclosure";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$4, "summary", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$5, [_p$21, _p$22]));
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_shell, "append", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "summary")]);
    const _tmp$6 = v_node.val;
    const _p$23 = "div";
    const _p$24 = "mooncode-media-body";
    const v_body = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [_p$23, _p$24]);
    const _p$25 = "role";
    const _p$26 = "group";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_body, "setAttribute", [_p$25, _p$26]);
    const _p$27 = "aria-label";
    const _p$28 = "Voice and screen tools";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_body, "setAttribute", [_p$27, _p$28]);
    const _tmp$7 = v_node.val;
    const _p$29 = "div";
    const _p$30 = "mooncode-media-toolbar";
    const v_toolbar = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [_p$29, _p$30]);
    const _p$31 = "role";
    const _p$32 = "group";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_toolbar, "setAttribute", [_p$31, _p$32]);
    const _p$33 = "aria-label";
    const _p$34 = "Browser speech";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_toolbar, "setAttribute", [_p$33, _p$34]);
    const _tmp$8 = v_node.val;
    const _p$35 = "span";
    const _p$36 = "mooncode-media-group-label";
    const _p$37 = "Speech";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_toolbar, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$8, [_p$35, _p$36, _p$37])]);
    const _tmp$9 = v_state.val;
    const _tmp$10 = v_button.val;
    const _p$38 = "Dictate";
    const _p$39 = () => {
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "recognition"))) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "recognition"), "stop", []);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_stop_realtime.val, []);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_stop_voice.val, []);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_start_listening.val, []);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$9, "dictate", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$10, [_p$38, _p$39]));
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "setIconButton");
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "dictate");
    const _p$40 = "mic";
    const _p$41 = "Dictate into draft";
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$11, [_tmp$12, _p$40, _p$41, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "pressed", _1: false }], 1))]);
    const _tmp$13 = v_state.val;
    const _tmp$14 = v_button.val;
    const _p$42 = "Voice turns";
    const _p$43 = () => {
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "voice"))) {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_stop_voice.val, []);
        const _tmp$15 = v_status.val;
        const _p$44 = "Voice turns ended.";
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$15, [_p$44]);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge10method__if(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_composer.val, []), "value"), "trim", []))) {
        const _tmp$15 = v_status.val;
        const _p$44 = "Send or clear your existing draft before starting voice turns.";
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$15, [_p$44]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_composer.val, []), "focus", []);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const _p$44 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_recognition_class.val, []));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$44)) {
        const _tmp$15 = v_status.val;
        const _p$45 = "Voice turns need browser speech recognition, which is unavailable here.";
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$15, [_p$45]);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_stop_realtime.val, []);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state.val, "voice", true);
      const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "setIconButton");
      const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "voiceButton");
      const _p$45 = "stop";
      const _p$46 = "End voice turns";
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$15, [_tmp$16, _p$45, _p$46, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "pressed", _1: true }], 1))]);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_start_listening.val, []);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$13, "voiceButton", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$14, [_p$42, _p$43]));
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "setIconButton");
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "voiceButton");
    const _p$44 = "chat";
    const _p$45 = "Start voice turns: send each phrase and read the answer";
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$15, [_tmp$16, _p$44, _p$45, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "pressed", _1: false }], 1))]);
    const _tmp$17 = v_button.val;
    const _p$46 = "Read answer";
    const _p$47 = () => {
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_stop_realtime.val, []);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_stop_voice.val, []);
      const v_answer = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_latest_answer.val, []);
      const _p$48 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_answer, "text"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$48)) {
        const _tmp$18 = v_status.val;
        const _p$49 = "There is no answer to read yet.";
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$18, [_p$49]);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_speak.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_answer, "text")]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const v_read = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$17, [_p$46, _p$47]);
    const _tmp$18 = v_state.val;
    const _tmp$19 = v_button.val;
    const _p$48 = "Stop speaking";
    const _p$49 = () => {
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_stop_voice.val, []);
      const _tmp$20 = v_status.val;
      const _p$50 = "Speaking stopped.";
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$20, [_p$50]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$18, "stopSpeaking", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$19, [_p$48, _p$49]));
    const _tmp$20 = v_state.val;
    const _tmp$21 = v_node.val;
    const _p$50 = "select";
    const _p$51 = "mooncode-media-language";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$20, "language", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$21, [_p$50, _p$51]));
    const _tmp$22 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "language");
    const _p$52 = "aria-label";
    const _p$53 = "Spoken language";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$22, "setAttribute", [_p$52, _p$53]);
    const _p$54 = "en-US";
    const _p$55 = "English";
    const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$54, _p$55]);
    const _p$56 = "zh-CN";
    const _p$57 = "中文";
    const _tmp$24 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$56, _p$57]);
    const _p$58 = "ja-JP";
    const _p$59 = "日本語";
    const _tmp$25 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$58, _p$59]);
    const _p$60 = "es-ES";
    const _p$61 = "Español";
    const _tmp$26 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$60, _p$61]);
    const _p$62 = "fr-FR";
    const _p$63 = "Français";
    const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$62, _p$63]);
    const _p$64 = "de-DE";
    const _p$65 = "Deutsch";
    const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$64, _p$65]);
    const _p$66 = "ko-KR";
    const _p$67 = "한국어";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$23, _tmp$24, _tmp$25, _tmp$26, _tmp$27, _tmp$28, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$66, _p$67])]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$29 = 0;
    while (true) {
      const _ = _tmp$29;
      if (_ < _bind$4) {
        const item_19190 = _bind$5[_];
        const v_value = _M0FP36vectie14moondesk_2dweb6bridge3get(item_19190, "0");
        const v_label = _M0FP36vectie14moondesk_2dweb6bridge3get(item_19190, "1");
        const _tmp$30 = v_node.val;
        const _p$68 = "option";
        const _p$69 = "";
        const v_option = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$30, [_p$68, _p$69, v_label]);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_option, "value", v_value);
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "language"), "append", [v_option]);
        _tmp$29 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$30 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "language");
    let _tmp$31;
    const _tmp$32 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "navigator"), "language");
    const _p$68 = "zh";
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge10method__if(_tmp$32, "startsWith", [_p$68]))) {
      const _p$69 = "zh-CN";
      _tmp$31 = _p$69;
    } else {
      const _p$69 = "en-US";
      _tmp$31 = _p$69;
    }
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$30, "value", _tmp$31);
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_toolbar, "append", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "dictate"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "voiceButton"), v_read, _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "stopSpeaking"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "language")]);
    const _tmp$33 = v_node.val;
    const _p$69 = "div";
    const _p$70 = "mooncode-media-toolbar";
    const v_capture_toolbar = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$33, [_p$69, _p$70]);
    const _p$71 = "role";
    const _p$72 = "group";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_capture_toolbar, "setAttribute", [_p$71, _p$72]);
    const _p$73 = "aria-label";
    const _p$74 = "Screen and camera capture";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_capture_toolbar, "setAttribute", [_p$73, _p$74]);
    const _tmp$34 = v_state.val;
    const _tmp$35 = v_button.val;
    const _p$75 = "Share screen";
    const _p$76 = () => {
      const _tmp$36 = v_start_capture.val;
      const _p$77 = "screen";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$36, [_p$77]);
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$34, "screenButton", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$35, [_p$75, _p$76]));
    const _tmp$36 = v_state.val;
    const _tmp$37 = v_button.val;
    const _p$77 = "Camera";
    const _p$78 = () => {
      const _tmp$38 = v_start_capture.val;
      const _p$79 = "camera";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$38, [_p$79]);
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$36, "cameraButton", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$37, [_p$77, _p$78]));
    const _tmp$38 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "cameraButton");
    const _p$79 = "Open camera preview; attach only the frames you choose";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$38, "title", _p$79);
    const _tmp$39 = v_node.val;
    const _p$80 = "span";
    const _p$81 = "mooncode-media-group-label";
    const _p$82 = "Capture";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_capture_toolbar, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$39, [_p$80, _p$81, _p$82]), _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "screenButton"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "cameraButton")]);
    const _tmp$40 = v_state.val;
    const _tmp$41 = v_node.val;
    const _p$83 = "p";
    const _p$84 = "mooncode-media-transcript";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$40, "transcript", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$41, [_p$83, _p$84]));
    const _tmp$42 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "transcript");
    const _p$85 = "aria-live";
    const _p$86 = "polite";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$42, "setAttribute", [_p$85, _p$86]);
    const _tmp$43 = v_state.val;
    const _tmp$44 = v_node.val;
    const _p$87 = "p";
    const _p$88 = "mooncode-media-status";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$43, "status", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$44, [_p$87, _p$88]));
    const _tmp$45 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "status");
    const _p$89 = "role";
    const _p$90 = "status";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$45, "setAttribute", [_p$89, _p$90]);
    const _tmp$46 = v_state.val;
    const _tmp$47 = v_node.val;
    const _p$91 = "div";
    const _p$92 = "mooncode-media-preview";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$46, "preview", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$47, [_p$91, _p$92]));
    _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "preview"), "hidden", true);
    const _tmp$48 = v_state.val;
    const _tmp$49 = v_node.val;
    const _p$93 = "video";
    const _p$94 = "mooncode-media-video";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$48, "video", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$49, [_p$93, _p$94]));
    _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "video"), "muted", true);
    _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "video"), "playsInline", true);
    const _tmp$50 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "video");
    const _p$95 = "aria-label";
    const _p$96 = "Live capture preview";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$50, "setAttribute", [_p$95, _p$96]);
    const _tmp$51 = v_state.val;
    const _tmp$52 = v_button.val;
    const _p$97 = "Attach this frame";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$51, "snapshot", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$52, [_p$97, v_attach_frame.val]));
    _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "snapshot"), "disabled", true);
    const _tmp$53 = v_node.val;
    const _p$98 = "div";
    const _p$99 = "mooncode-media-toolbar";
    const v_capture_actions = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$53, [_p$98, _p$99]);
    const _tmp$54 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "snapshot");
    const _tmp$55 = v_button.val;
    const _p$100 = "Stop capture";
    const _p$101 = () => {
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_stop_capture.val, []);
      const _tmp$56 = v_status.val;
      const _p$102 = "Capture stopped.";
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$56, [_p$102]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_capture_actions, "append", [_tmp$54, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$55, [_p$100, _p$101])]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "preview"), "append", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "video"), v_capture_actions]);
    const _tmp$56 = v_node.val;
    const _p$102 = "details";
    const _p$103 = "mooncode-realtime-tools";
    const v_realtime = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$56, [_p$102, _p$103]);
    const _tmp$57 = v_node.val;
    const _p$104 = "summary";
    const _p$105 = "";
    const _p$106 = "Provider realtime voice";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_realtime, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$57, [_p$104, _p$105, _p$106])]);
    const _tmp$58 = v_node.val;
    const _p$107 = "div";
    const _p$108 = "mooncode-media-toolbar";
    const v_realtime_toolbar = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$58, [_p$107, _p$108]);
    const _tmp$59 = v_state.val;
    const _tmp$60 = v_node.val;
    const _p$109 = "input";
    const _p$110 = "mooncode-media-language";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$59, "realtimeModel", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$60, [_p$109, _p$110]));
    const _tmp$61 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeModel");
    const _p$111 = "gpt-realtime";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$61, "value", _p$111);
    const _tmp$62 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeModel");
    const _p$112 = "aria-label";
    const _p$113 = "Realtime model";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$62, "setAttribute", [_p$112, _p$113]);
    const _tmp$63 = v_node.val;
    const _p$114 = "label";
    const _p$115 = "mooncode-media-model-label";
    const v_realtime_model_label = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$63, [_p$114, _p$115]);
    const _tmp$64 = v_node.val;
    const _p$116 = "span";
    const _p$117 = "mooncode-media-group-label";
    const _p$118 = "Model";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_realtime_model_label, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$64, [_p$116, _p$117, _p$118]), _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeModel")]);
    const _tmp$65 = v_state.val;
    const _tmp$66 = v_button.val;
    const _p$119 = "Start provider voice";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$65, "realtimeStart", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$66, [_p$119, v_start_realtime.val]));
    const _tmp$67 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "setIconButton");
    const _tmp$68 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeStart");
    const _p$120 = "mic";
    const _p$121 = "Start provider voice";
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$67, [_tmp$68, _p$120, _p$121, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "pressed", _1: false }], 1))]);
    const _tmp$69 = v_state.val;
    const _tmp$70 = v_button.val;
    const _p$122 = "Mute";
    const _p$123 = () => {
      const _tmp$71 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeMute");
      const _p$124 = "aria-pressed";
      const _tmp$72 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$71, "getAttribute", [_p$124]);
      const _p$125 = "true";
      const _p$126 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$72, _p$125);
      const v_muted = _p$126;
      _M0FP36vectie14moondesk_2dweb6bridge10method__if(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtime"), "mute", [v_muted]);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state.val, "realtimeMuted", v_muted);
      const _tmp$73 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "setIconButton");
      const _tmp$74 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeMute");
      let _tmp$75;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_muted)) {
        const _p$127 = "mic-off";
        _tmp$75 = _p$127;
      } else {
        const _p$127 = "mic";
        _tmp$75 = _p$127;
      }
      const _tmp$76 = _tmp$75;
      let _tmp$77;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_muted)) {
        const _p$127 = "Unmute microphone";
        _tmp$77 = _p$127;
      } else {
        const _p$127 = "Mute microphone";
        _tmp$77 = _p$127;
      }
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$73, [_tmp$74, _tmp$76, _tmp$77, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "pressed", _1: v_muted }], 1))]);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_update_summary.val, []);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$69, "realtimeMute", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$70, [_p$122, _p$123]));
    const _tmp$71 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "setIconButton");
    const _tmp$72 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeMute");
    const _p$124 = "mic";
    const _p$125 = "Mute microphone";
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$71, [_tmp$72, _p$124, _p$125, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "pressed", _1: false }], 1))]);
    _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeMute"), "disabled", true);
    const _tmp$73 = v_state.val;
    const _tmp$74 = v_button.val;
    const _p$126 = "Interrupt voice";
    const _p$127 = () => _M0FP36vectie14moondesk_2dweb6bridge10method__if(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtime"), "interrupt", []);
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$73, "realtimeInterrupt", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$74, [_p$126, _p$127]));
    _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeInterrupt"), "disabled", true);
    const _tmp$75 = v_state.val;
    const _tmp$76 = v_node.val;
    const _p$128 = "audio";
    const _p$129 = "";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$75, "realtimeAudio", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$76, [_p$128, _p$129]));
    _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeAudio"), "autoplay", true);
    _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeAudio"), "controls", true);
    _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeAudio"), "hidden", true);
    const _tmp$77 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeAudio");
    const _p$130 = "aria-label";
    const _p$131 = "Play voice";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$77, "setAttribute", [_p$130, _p$131]);
    const _tmp$78 = v_state.val;
    const _tmp$79 = v_node.val;
    const _p$132 = "p";
    const _p$133 = "mooncode-media-transcript mooncode-realtime-transcript";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$78, "realtimeTranscript", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$79, [_p$132, _p$133]));
    const _tmp$80 = v_state.val;
    const _tmp$81 = v_button.val;
    const _p$134 = "Transcript to draft";
    const _p$135 = () => {
      const v_text = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeTranscript"), "textContent");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_text, () => {
        const _tmp$82 = v_append_draft.val;
        const _p$136 = `Voice conversation:\n${_M0FP36vectie14moondesk_2dweb6bridge4text(v_text)}`;
        return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$82, [_p$136]);
      }))) {
        const _tmp$82 = v_status.val;
        const _p$136 = "Voice transcript added to your draft. Review and send to save it in this chat.";
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$82, [_p$136]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$80, "transcriptToDraft", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$81, [_p$134, _p$135]));
    _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "transcriptToDraft"), "disabled", true);
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_realtime_toolbar, "append", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeStart"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeMute"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeInterrupt"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "transcriptToDraft")]);
    const _tmp$82 = v_node.val;
    const _p$136 = "p";
    const _p$137 = "mooncode-media-status";
    const _p$138 = "Uses your chat provider’s Realtime API and microphone. Coding requests run in this chat. Add the transcript to your draft to keep it.";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_realtime, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$82, [_p$136, _p$137, _p$138]), v_realtime_model_label, v_realtime_toolbar, _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeAudio"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeTranscript")]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_body, "append", [v_toolbar, v_capture_toolbar, v_realtime, _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "transcript"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "status"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "preview")]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_shell, "append", [v_body]);
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_state.val, "shell", v_shell);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_update_summary.val, []);
    return v_shell;
  };
  v_create_shell.val = _p$17;
  const _p$18 = () => {
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_composer.val, []);
    const _p$19 = ".mooncode-composer";
    const v_target = _M0FP36vectie14moondesk_2dweb6bridge10method__if(_tmp$2, "closest", [_p$19]);
    const _p$20 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_target);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$20)) {
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "context"))) {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_stop_realtime.val, []);
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_stop_voice.val, []);
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_stop_capture.val, []);
        const _tmp$3 = v_state.val;
        const _p$21 = "";
        _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "context", _p$21);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const _p$21 = ".composer-footer";
    const v_footer = _M0FP36vectie14moondesk_2dweb6bridge4call(v_target, "querySelector", [_p$21]);
    const _p$22 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_footer);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$22)) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const v_next_context = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_context.val, []);
    const _p$23 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "context"), v_next_context);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$23)) {
      const v_creating_session = _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "voice"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "waiting")), () => _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtime"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeWaiting"))), () => {
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "context");
        const _p$24 = ":";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "endsWith", [_p$24]);
      }), () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_next_context, "startsWith", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "context")]));
      const _p$24 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_creating_session);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$24)) {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_stop_realtime.val, []);
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_stop_voice.val, []);
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_stop_capture.val, []);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state.val, "realtimeLines", _M0FP36vectie14moondesk_2dweb6bridge4list([]));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeTranscript"))) {
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeTranscript");
          const _p$25 = "";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "textContent", _p$25);
        }
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "transcript"))) {
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "transcript");
          const _p$25 = "";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "textContent", _p$25);
        }
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "transcriptToDraft"))) {
          _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "transcriptToDraft"), "disabled", true);
        }
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "shell"))) {
          _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "shell"), "open", false);
        }
        const _tmp$3 = v_status.val;
        const _p$25 = "";
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_p$25]);
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state.val, "context", v_next_context);
    }
    const _p$24 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "shell"));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$24)) {
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_create_shell.val, []);
    }
    const _p$25 = "[data-testid=\"mooncode-attach-image\"]";
    const v_attachment = _M0FP36vectie14moondesk_2dweb6bridge4call(v_footer, "querySelector", [_p$25]);
    const _p$26 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "shell"), "parentElement"), v_footer);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$26, () => _M0FP36vectie14moondesk_2dweb6bridge9and__then(v_attachment, () => {
      const _p$27 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "shell"), "nextElementSibling"), v_attachment);
      return _p$27;
    })))) {
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_footer, "insertBefore", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "shell"), v_attachment]);
    }
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtime"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeWaiting")))) {
      const v_answer = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_latest_answer.val, []);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge3get(v_answer, "text"), () => {
        const _p$27 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_answer, "key"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeReplyBefore"));
        return _p$27;
      }), () => {
        const _p$27 = "done";
        const _p$28 = "complete";
        const _p$29 = "completed";
        const _p$30 = "succeeded";
        const _p$31 = "failed";
        const _p$32 = "interrupted";
        const _p$33 = "cancelled";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$27, _p$28, _p$29, _p$30, _p$31, _p$32, _p$33]), "includes", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_answer, "status")]);
      }))) {
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state.val, "realtimeWaiting", false);
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtime");
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_answer, "status"));
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_answer, "text");
        const _p$27 = -_M0FP36vectie14moondesk_2dweb6bridge6number(24000);
        const _p$28 = `Coding chat result (${_tmp$4}):\n${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "slice", [_p$27]))}`;
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "addContext", [_p$28]);
      }
    }
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "voice"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "waiting")))) {
      const v_answer = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_latest_answer.val, []);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge3get(v_answer, "text"), () => {
        const _p$27 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_answer, "key"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "replyBefore"));
        return _p$27;
      }), () => {
        const _p$27 = "done";
        const _p$28 = "complete";
        const _p$29 = "completed";
        const _p$30 = "succeeded";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$27, _p$28, _p$29, _p$30]), "includes", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_answer, "status")]);
      }))) {
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state.val, "waiting", false);
        const _tmp$3 = v_speak.val;
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_answer, "text");
        const _p$27 = () => {
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "voice"))) {
            _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_start_listening.val, []);
          }
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        };
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [_tmp$4, _p$27]);
      }
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_install_moon_code_media_tools.val = _p$18;
  const _tmp$2 = { _0: "shell", _1: _M0FP36vectie14moondesk_2dweb6bridge11null__value };
  const _p$19 = "";
  const _tmp$3 = { _0: "context", _1: _p$19 };
  const _tmp$4 = { _0: "recognition", _1: _M0FP36vectie14moondesk_2dweb6bridge11null__value };
  const _tmp$5 = { _0: "stream", _1: _M0FP36vectie14moondesk_2dweb6bridge11null__value };
  const _tmp$6 = { _0: "voice", _1: false };
  const _tmp$7 = { _0: "waiting", _1: false };
  const _p$20 = "";
  const _tmp$8 = { _0: "replyBefore", _1: _p$20 };
  const _p$21 = "";
  v_state.val = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, { _0: "captureKind", _1: _p$21 }, { _0: "busyCapture", _1: false }, { _0: "speechToken", _1: 0 }, { _0: "captureToken", _1: 0 }], 11));
  const _p$22 = () => _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "window"), "SpeechRecognition"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "window"), "webkitSpeechRecognition"));
  v_recognition_class.val = _p$22;
  const _p$23 = () => {
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document");
    const _p$24 = "[data-testid=\"mooncode-input\"]";
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "querySelector", [_p$24]);
  };
  v_composer.val = _p$23;
  const _p$24 = () => {
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document");
    const _p$25 = "[data-testid=\"mooncode-center\"]";
    const v_root = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "querySelector", [_p$25]);
    const _p$26 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "dataset"), "workspaceId"), () => {
      const _p$27 = "";
      return _p$27;
    }))}:${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "dataset"), "sessionId"), () => {
      const _p$27 = "";
      return _p$27;
    }))}`;
    return _p$26;
  };
  v_context.val = _p$24;
  const _p$25 = _M0FP36vectie14moondesk_2dweb6bridge4kind(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document"));
  const _p$26 = "undefined";
  const _p$27 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_p$25, _p$26);
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$27)) {
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_install_moon_code_media_tools.val, []);
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "MutationObserver");
    const _p$28 = (records) => {
      if (!_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "waiting")) && (!_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "realtimeWaiting")) && _M0FP36vectie14moondesk_2dweb20workspace__observers16transcript__only(records))) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_install_moon_code_media_tools.val, []);
    };
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$9, [_p$28]);
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document"), "documentElement");
    const _tmp$12 = { _0: "childList", _1: true };
    const _tmp$13 = { _0: "subtree", _1: true };
    const _tmp$14 = { _0: "attributes", _1: true };
    const _p$29 = "data-session-id";
    const _p$30 = "data-workspace-id";
    const _p$31 = "data-status";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "observe", [_tmp$11, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$12, _tmp$13, _tmp$14, { _0: "attributeFilter", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_p$29, _p$30, _p$31]) }], 4))]);
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "window");
    const _p$32 = "pagehide";
    const _p$33 = () => {
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_stop_realtime.val, []);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_stop_voice.val, []);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_stop_capture.val, []);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$15, "addEventListener", [_p$32, _p$33]);
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "window");
    const _p$34 = "keydown";
    const _p$35 = (v_event) => {
      const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "key");
      const _p$36 = "Escape";
      const _p$37 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$17, _p$36);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$37, () => {
        const _p$38 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "shell"), "open"));
        return _p$38;
      }))) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "preventDefault", []);
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "stopPropagation", []);
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "shell"), "open", false);
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "summary"), "focus", []);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$16, "addEventListener", [_p$34, _p$35]);
    const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "window");
    const _p$36 = "pointerdown";
    const _p$37 = (v_event) => {
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "shell"), "open"), () => {
        const _p$38 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "shell"), "contains", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")]));
        return _p$38;
      }))) {
        _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "shell"), "open", false);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$17, "addEventListener", [_p$36, _p$37]);
  }
  const observer = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "observe");
  if (_M0FP36vectie14moondesk_2dweb6bridge7present(observer)) {
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(observer, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "state", _1: v_state.val }, { _0: "startListening", _1: v_start_listening.val }, { _0: "stopVoice", _1: v_stop_voice.val }, { _0: "speak", _1: v_speak.val }, { _0: "startCapture", _1: v_start_capture.val }], 5))]);
  }
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "installMoonCodeMediaTools", _1: v_install_moon_code_media_tools.val }], 1));
}
export { _M0FP36vectie14moondesk_2dweb35mooncode__media__tools__runtime__js10initialize as initialize }
