// Generated MoonBit module from ui/desk-web/mooncode_developer_tools_runtime_js/module.mbt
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
function _M0DTP36vectie14moondesk_2dweb39mooncode__developer__tools__runtime__js95_24vectie_2fmoondesk_2dweb_2fmooncode__developer__tools__runtime__js_2einitialize_2e_2acontinueL5StateS3428State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moondesk_2dweb39mooncode__developer__tools__runtime__js95_24vectie_2fmoondesk_2dweb_2fmooncode__developer__tools__runtime__js_2einitialize_2e_2acontinueL5StateS3428State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb39mooncode__developer__tools__runtime__js95_24vectie_2fmoondesk_2dweb_2fmooncode__developer__tools__runtime__js_2einitialize_2e_2acontinueL5StateS3428State__1(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb39mooncode__developer__tools__runtime__js95_24vectie_2fmoondesk_2dweb_2fmooncode__developer__tools__runtime__js_2einitialize_2e_2acontinueL5StateS3428State__1.prototype.$tag = 1;
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTP36vectie14moondesk_2dweb39mooncode__developer__tools__runtime__js81_24vectie_2fmoondesk_2dweb_2fmooncode__developer__tools__runtime__js_2einitializeL5StateS3168State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb39mooncode__developer__tools__runtime__js81_24vectie_2fmoondesk_2dweb_2fmooncode__developer__tools__runtime__js_2einitializeL5StateS3168State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb39mooncode__developer__tools__runtime__js81_24vectie_2fmoondesk_2dweb_2fmooncode__developer__tools__runtime__js_2einitializeL5StateS3128State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb39mooncode__developer__tools__runtime__js81_24vectie_2fmoondesk_2dweb_2fmooncode__developer__tools__runtime__js_2einitializeL5StateS3128State__0.prototype.$tag = 0;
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
function _M0FP36vectie14moondesk_2dweb6bridge6remove(target, key) {
  return _M0FP36vectie14moondesk_2dweb6bridge7present(target) ? _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Reflect"), "deleteProperty", [target, key]) : true;
}
function _M0FP36vectie14moondesk_2dweb6bridge13checked__call(target, key, args) {
  return _M0FP36vectie14moondesk_2dweb6bridge7checked(() => _M0FP36vectie14moondesk_2dweb6bridge4call(target, key, args));
}
function _M0FP36vectie14moondesk_2dweb6bridge19checked__method__if(target, key, args) {
  return _M0FP36vectie14moondesk_2dweb6bridge7checked(() => _M0FP36vectie14moondesk_2dweb6bridge10method__if(target, key, args));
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
function _M0FP36vectie14moondesk_2dweb39mooncode__developer__tools__runtime__js10initializeN16_2aasync__driverS906(_state) {
  const _State_0 = _state;
  const v_root = _State_0._1;
  const _cont_param = _State_0._0;
  _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "dataset"), "compareLoading");
  if (_cont_param.$tag === 1) {
  } else {
    const _Err = _cont_param;
    const _cause = _Err._0;
    _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_cause);
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb39mooncode__developer__tools__runtime__js10initializeN16_2aasync__driverS907(_state) {
  const _State_0 = _state;
  const v_root = _State_0._1;
  const _cont_param = _State_0._0;
  const v_install_moon_code_compare = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "installMoonCodeCompare");
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_install_moon_code_compare, [v_root]);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "dataset");
  const _p$2 = "true";
  _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$2, "compareInstalled", _p$2);
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moondesk_2dweb39mooncode__developer__tools__runtime__js10initializeN16_2aasync__driverS908(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_root = _State_0._2;
      const v_action = _State_0._1;
      const _cont_param = _State_0._0;
      const v_open_moon_code_compare_from = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "openMoonCodeCompareFrom");
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_open_moon_code_compare_from, [v_root, v_action]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._5;
      const _cont = _State_1._4;
      const v_root = _State_1._3;
      const v_action = _State_1._2;
      const bindings = _State_1._1;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "load:./mooncode-compare-runtime.js"), []), (_cont_param) => {
        let _err;
        _L: {
          const _bind$4 = _M0FP36vectie14moondesk_2dweb39mooncode__developer__tools__runtime__js10initializeN16_2aasync__driverS908(new _M0DTP36vectie14moondesk_2dweb39mooncode__developer__tools__runtime__js95_24vectie_2fmoondesk_2dweb_2fmooncode__developer__tools__runtime__js_2einitialize_2e_2acontinueL5StateS3428State__0(_cont_param, v_action, v_root));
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
      let _tmp$3;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$4 = _tmp$3;
      if (_tmp$4.$tag === 1) {
        const _Some = _tmp$4;
        const _payload = _Some._0;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb39mooncode__developer__tools__runtime__js95_24vectie_2fmoondesk_2dweb_2fmooncode__developer__tools__runtime__js_2einitialize_2e_2acontinueL5StateS3428State__0(_payload, v_action, v_root);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb39mooncode__developer__tools__runtime__js10initialize(bindings) {
  const v__h_t_t_p__p_r_o_t_o_c_o_l_s = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v__o_p_e_n__t_o_o_l__s_t_a_t_e_s = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v__r_e_a_s_o_n_i_n_g__o_p_t_i_o_n_s = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v__t_a_s_k__i_n_t_e_n_t__o_p_t_i_o_n_s = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_developer_tools_open = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_selected_developer_tool = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v__d_e_v_e_l_o_p_e_r__t_o_o_l_s__o_p_e_n__k_e_y = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_normalize_developer_browser_url = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_moon_code_command_request = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_moon_code_tool_state_opens = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_wrap_tool_section = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_enhance_evidence_card = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_enhance_approval_card = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_enhance_tool_transcript = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_dispatch_control_value = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_composer_settings_summary = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_update_composer_settings = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_composer_control = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_install_composer_controls = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_ensure_developer_tools_shell = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_set_status = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_install_tabs = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_install_terminal = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_load_compare = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_install_compare_from_actions = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_install_browser = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_install_root = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_install_moon_code_developer_tools = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _p$2 = (v_value, arg_1) => {
    const v_base = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "globalThis"), "location"), "href"), () => {
      const _p$3 = "http://127.0.0.1/";
      return _p$3;
    }));
    const v_raw = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "String"), [_M0FP36vectie14moondesk_2dweb6bridge11alternative(v_value, () => {
      const _p$3 = "";
      return _p$3;
    })]), "trim", []);
    const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_raw);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$3, () => {
      const _p$4 = "about:blank";
      const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_raw, _p$4);
      return _p$5;
    }))) {
      const _p$4 = "about:blank";
      return _p$4;
    }
    const v_candidate = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(v_raw);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "RegExp");
    const _p$4 = "^(localhost|127(?:\\.\\d{1,3}){3})(:\\d+)?(?:\\/|$)";
    const _p$5 = "i";
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$4, _p$5]), "test", [v_raw]))) {
      const _p$6 = `http://${_M0FP36vectie14moondesk_2dweb6bridge4text(v_raw)}`;
      v_candidate.val = _p$6;
      v_candidate.val;
    }
    const v_url = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
      v_url.val = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "URL"), [v_candidate.val, v_base]);
      v_url.val;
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
      return _M0FP36vectie14moondesk_2dweb6bridge11null__value;
    }
    return _M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v__h_t_t_p__p_r_o_t_o_c_o_l_s.val, "has", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_url.val, "protocol")])) ? _M0FP36vectie14moondesk_2dweb6bridge4call(v_url.val, "toString", []) : _M0FP36vectie14moondesk_2dweb6bridge11null__value;
  };
  v_normalize_developer_browser_url.val = _p$2;
  const _p$3 = (v_command) => {
    const v_value = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "String"), [_M0FP36vectie14moondesk_2dweb6bridge11alternative(v_command, () => {
      const _p$4 = "";
      return _p$4;
    })]), "trim", []);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_value)) {
      const _p$4 = `Run this command and report the complete command evidence:\n\n${_M0FP36vectie14moondesk_2dweb6bridge4text(v_value)}`;
      return _p$4;
    } else {
      const _p$4 = "";
      return _p$4;
    }
  };
  v_moon_code_command_request.val = _p$3;
  const _p$4 = (v_state) => _M0FP36vectie14moondesk_2dweb6bridge4call(v__o_p_e_n__t_o_o_l__s_t_a_t_e_s.val, "has", [v_state]);
  v_moon_code_tool_state_opens.val = _p$4;
  const _p$5 = (v_node, v_label, v_kind) => {
    const _p$6 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "HTMLElement"), "prototype"), "isPrototypeOf", [v_node]));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$6, () => {
      const _p$7 = ".mooncode-tool-section";
      return _M0FP36vectie14moondesk_2dweb6bridge4call(v_node, "closest", [_p$7]);
    }))) {
      return _M0FP36vectie14moondesk_2dweb6bridge11null__value;
    }
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document");
    const _p$7 = "section";
    const v_section = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "createElement", [_p$7]);
    const _p$8 = `mooncode-tool-section ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_kind)}`;
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_section, "className", _p$8);
    const _p$9 = "aria-label";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_section, "setAttribute", [_p$9, v_label]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document");
    const _p$10 = "h3";
    const v_title = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "createElement", [_p$10]);
    const _p$11 = "mooncode-tool-section-title";
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_title, "className", _p$11);
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_title, "textContent", v_label);
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document");
    const _p$12 = "div";
    const v_body = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "createElement", [_p$12]);
    const _p$13 = "mooncode-tool-section-body";
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_body, "className", _p$13);
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_node, "before", [v_section]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_body, "append", [v_node]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_section, "append", [v_title, v_body]);
    return v_section;
  };
  v_wrap_tool_section.val = _p$5;
  const _p$6 = (v_card) => {
    const v_state = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "HTMLDetailsElement"), "prototype"), "isPrototypeOf", [v_card]));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$7, () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_card, "dataset"), "toolDetailsInstalled");
      const _p$8 = "true";
      const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$8);
      return _p$9;
    }))) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_card, "dataset");
    const _p$8 = "true";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$2, "toolDetailsInstalled", _p$8);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_card, "classList");
    const _p$9 = "mooncode-tool-card";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "add", [_p$9]);
    v_state.val = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_card, "dataset"), "state"), () => {
      const _p$10 = "recorded";
      return _p$10;
    });
    _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_card, "dataset"), "state", v_state.val);
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_card, "open", _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_moon_code_tool_state_opens.val, [v_state.val]), () => {
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_card, "classList");
      const _p$10 = "summary-only";
      const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "contains", [_p$10]));
      return _p$11;
    }));
    _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_card, "dataset"), "defaultOpen", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "String"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_card, "open")]));
    const _p$10 = ":scope > .mooncode-evidence-summary";
    const v_summary = _M0FP36vectie14moondesk_2dweb6bridge4call(v_card, "querySelector", [_p$10]);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_summary)) {
      const _p$11 = ".mooncode-evidence-kind";
      const v_kind = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge10method__if(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_summary, "querySelector", [_p$11]), "textContent"), "trim", []), () => {
        const _p$12 = "Tool";
        return _p$12;
      });
      const _p$12 = ".mooncode-evidence-title";
      const v_title = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge10method__if(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_summary, "querySelector", [_p$12]), "textContent"), "trim", []), () => {
        const _p$13 = "Details";
        return _p$13;
      });
      const _p$13 = "aria-label";
      const _p$14 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_kind)}: ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_title)}. Status ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_state.val)}`;
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_summary, "setAttribute", [_p$13, _p$14]);
    }
    const v_sections = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const _p$11 = ":scope > .mooncode-evidence-detail";
    const v_detail = _M0FP36vectie14moondesk_2dweb6bridge4call(v_card, "querySelector", [_p$11]);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_detail)) {
      const _tmp$4 = v_wrap_tool_section.val;
      const _p$12 = "Arguments / context";
      const _p$13 = "arguments";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_sections, "push", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [v_detail, _p$12, _p$13])]);
    }
    const _p$12 = ":scope > .mooncode-evidence-text";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(v_card, "querySelectorAll", [_p$12]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < _bind$4) {
        const item_3235 = _bind$5[_];
        const _p$13 = ".mooncode-evidence-toolbar span";
        const v_label = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge10method__if(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(item_3235, "querySelector", [_p$13]), "textContent"), "trim", []), () => {
          const _p$14 = "";
          return _p$14;
        });
        let v_kind;
        const _p$14 = "Command";
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_label, "startsWith", [_p$14]))) {
          const _p$15 = "command";
          v_kind = _p$15;
        } else {
          const _p$15 = "output";
          v_kind = _p$15;
        }
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_sections, "push", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_wrap_tool_section.val, [item_3235, _M0FP36vectie14moondesk_2dweb6bridge11alternative(v_label, () => {
          const _p$15 = "command";
          const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_kind, _p$15);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$16)) {
            const _p$17 = "Command";
            return _p$17;
          } else {
            const _p$17 = "Output";
            return _p$17;
          }
        }), v_kind])]);
        _tmp$4 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$13 = ":scope > .mooncode-diff-shell";
    const v_diff = _M0FP36vectie14moondesk_2dweb6bridge4call(v_card, "querySelector", [_p$13]);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_diff)) {
      const _tmp$5 = v_wrap_tool_section.val;
      const _p$14 = "Diff";
      const _p$15 = "diff";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_sections, "push", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$5, [v_diff, _p$14, _p$15])]);
    }
    const _p$14 = ":scope > .mooncode-sandbox-receipt";
    const v_receipt = _M0FP36vectie14moondesk_2dweb6bridge4call(v_card, "querySelector", [_p$14]);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_receipt)) {
      const _tmp$5 = v_wrap_tool_section.val;
      const _p$15 = "Approval / receipt";
      const _p$16 = "receipt";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_sections, "push", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$5, [v_receipt, _p$15, _p$16])]);
    }
    const v_order = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "arguments", _1: 0 }, { _0: "command", _1: 1 }, { _0: "output", _1: 2 }, { _0: "diff", _1: 3 }, { _0: "receipt", _1: 4 }], 5));
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_sections, "filter", [_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Boolean")]);
    const _p$15 = (v_a, v_b) => {
      const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_order, _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_a, "classList"), _M0FP36vectie14moondesk_2dweb6bridge4text(1))))) - _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_order, _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_b, "classList"), _M0FP36vectie14moondesk_2dweb6bridge4text(1)))));
      return _p$16;
    };
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "sort", [_p$15]);
    const _p$16 = (v_section) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_card, "append", [v_section]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "forEach", [_p$16]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_enhance_evidence_card.val = _p$6;
  const _p$7 = (v_card) => {
    const v_state = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "HTMLElement"), "prototype"), "isPrototypeOf", [v_card]));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$8, () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "HTMLDetailsElement"), "prototype"), "isPrototypeOf", [v_card])))) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    v_state.val = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_card, "dataset"), "state"), () => {
      const _p$9 = "recorded";
      return _p$9;
    });
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document");
    const _p$9 = "details";
    const v_details = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "createElement", [_p$9]);
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge3get(v_card, "attributes"));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$4) {
        const item_4323 = _bind$5[_];
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_details, "setAttribute", [_M0FP36vectie14moondesk_2dweb6bridge3get(item_4323, "name"), _M0FP36vectie14moondesk_2dweb6bridge3get(item_4323, "value")]);
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_details, "classList");
    const _p$10 = "mooncode-tool-card";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "add", [_p$10]);
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_details, "open", _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_moon_code_tool_state_opens.val, [v_state.val]));
    _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_details, "dataset"), "defaultOpen", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "String"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_details, "open")]));
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_details, "dataset");
    const _p$11 = "true";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$5, "toolDetailsInstalled", _p$11);
    const _p$12 = ".mooncode-approval-copy > strong";
    const v_title_text = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge10method__if(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_card, "querySelector", [_p$12]), "textContent"), "trim", []), () => {
      const _p$13 = "Approval";
      return _p$13;
    });
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document");
    const _p$13 = "summary";
    const v_summary = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "createElement", [_p$13]);
    const _p$14 = "mooncode-evidence-summary mooncode-approval-summary";
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_summary, "className", _p$14);
    const _p$15 = "aria-label";
    const _p$16 = `Approval: ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_title_text)}. Status ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_state.val)}`;
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_summary, "setAttribute", [_p$15, _p$16]);
    const _p$17 = "mooncode-evidence-kind approval";
    const _p$18 = "Approval";
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$17, _p$18]);
    const _p$19 = "mooncode-evidence-title";
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$19, v_title_text]);
    const _p$20 = `mooncode-evidence-state ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_state.val)}`;
    const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$7, _tmp$8, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$20, v_state.val])]));
    const _bind$7 = _bind$6.len;
    const _bind$8 = _bind$6.buf;
    let _tmp$9 = 0;
    while (true) {
      const _ = _tmp$9;
      if (_ < _bind$7) {
        const item_4932 = _bind$8[_];
        const v_class_name = _M0FP36vectie14moondesk_2dweb6bridge3get(item_4932, "0");
        const v_text = _M0FP36vectie14moondesk_2dweb6bridge3get(item_4932, "1");
        const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document");
        const _p$21 = "span";
        const v_span = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "createElement", [_p$21]);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_span, "className", v_class_name);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_span, "textContent", v_text);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_summary, "append", [v_span]);
        _tmp$9 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_details, "append", _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4list([v_summary]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Array"), "from", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_card, "childNodes")])]));
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_card, "replaceWith", [v_details]);
    const _p$21 = ".mooncode-approval-detail";
    const v_technical = _M0FP36vectie14moondesk_2dweb6bridge4call(v_details, "querySelector", [_p$21]);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_technical)) {
      const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_technical, "classList");
      const _p$22 = "mooncode-tool-section";
      const _p$23 = "receipt";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "add", [_p$22, _p$23]);
      const _p$24 = "aria-label";
      const _p$25 = "Approval / receipt · Technical details";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_technical, "setAttribute", [_p$24, _p$25]);
      const _p$26 = "summary";
      const v_technical_summary = _M0FP36vectie14moondesk_2dweb6bridge4call(v_technical, "querySelector", [_p$26]);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_technical_summary)) {
        const _p$27 = "Approval / receipt";
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_technical_summary, "textContent", _p$27);
      }
      const _p$27 = "pre";
      const v_arguments_block = _M0FP36vectie14moondesk_2dweb6bridge4call(v_technical, "querySelector", [_p$27]);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_arguments_block)) {
        const _tmp$11 = v_wrap_tool_section.val;
        const _p$28 = "Arguments";
        const _p$29 = "arguments";
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$11, [v_arguments_block, _p$28, _p$29]);
      }
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_enhance_approval_card.val = _p$7;
  const _p$8 = (arg_0) => {
    const v_scope = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_0, () => _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document"));
    const _p$9 = "[data-testid=\"mooncode-evidence\"]";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(v_scope, "querySelectorAll", [_p$9]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$4) {
        const item_5908 = _bind$5[_];
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_enhance_evidence_card.val, [item_5908]);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$10 = "[data-testid=\"mooncode-approval\"]";
    const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(v_scope, "querySelectorAll", [_p$10]));
    const _bind$7 = _bind$6.len;
    const _bind$8 = _bind$6.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$7) {
        const item_6016 = _bind$8[_];
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_enhance_approval_card.val, [item_6016]);
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_enhance_tool_transcript.val = _p$8;
  const _p$9 = (v_root, v_kind, v_value) => {
    const _p$10 = `[data-mooncode-control-sync=\"${_M0FP36vectie14moondesk_2dweb6bridge4text(v_kind)}\"]`;
    const v_sync = _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "querySelector", [_p$10]);
    const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "HTMLInputElement"), "prototype"), "isPrototypeOf", [v_sync]));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$11)) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_sync, "value", v_value);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "InputEvent");
    const _p$12 = "input";
    const _tmp$3 = { _0: "bubbles", _1: true };
    const _tmp$4 = { _0: "composed", _1: true };
    const _p$13 = "insertText";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_sync, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$12, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, { _0: "inputType", _1: _p$13 }, { _0: "data", _1: v_value }], 4))])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_dispatch_control_value.val = _p$9;
  const _p$10 = (arg_0, arg_1, arg_2) => {
    const v_reasoning = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_0, () => {
      const _p$11 = "none";
      return _p$11;
    });
    const v_task_intent = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => {
      const _p$11 = "auto";
      return _p$11;
    });
    const v_i18n = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_2, () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "globalThis"), "window"), "MoonSuiteI18n"));
    const _tmp$2 = v__r_e_a_s_o_n_i_n_g__o_p_t_i_o_n_s.val;
    const _p$11 = (arg_0$2) => {
      const v_value = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0$2, "0");
      const _p$12 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_value, v_reasoning);
      return _p$12;
    };
    const v_reasoning_option = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "find", [_p$11]), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v__r_e_a_s_o_n_i_n_g__o_p_t_i_o_n_s.val, _M0FP36vectie14moondesk_2dweb6bridge4text(0)));
    const _tmp$3 = v__t_a_s_k__i_n_t_e_n_t__o_p_t_i_o_n_s.val;
    const _p$12 = (arg_0$2) => {
      const v_value = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0$2, "0");
      const _p$13 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_value, v_task_intent);
      return _p$13;
    };
    const v_task_option = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "find", [_p$12]), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v__t_a_s_k__i_n_t_e_n_t__o_p_t_i_o_n_s.val, _M0FP36vectie14moondesk_2dweb6bridge4text(0)));
    const v_reasoning_label = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge10method__if(v_i18n, "message", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_reasoning_option, _M0FP36vectie14moondesk_2dweb6bridge4text(2))]), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_reasoning_option, _M0FP36vectie14moondesk_2dweb6bridge4text(1)));
    const v_task_label = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge10method__if(v_i18n, "message", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_task_option, _M0FP36vectie14moondesk_2dweb6bridge4text(2))]), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_task_option, _M0FP36vectie14moondesk_2dweb6bridge4text(1)));
    const v_params = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "reasoning", _1: v_reasoning_label }, { _0: "task", _1: v_task_label }], 2));
    const _p$13 = "code.response_settings_summary";
    const _tmp$4 = { _0: "label", _1: _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge10method__if(v_i18n, "message", [_p$13, v_params]), () => {
      const _p$14 = `Response settings. Reasoning: ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_reasoning_label)}. Task purpose: ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_task_label)}`;
      return _p$14;
    }) };
    const _tmp$5 = { _0: "params", _1: v_params };
    const _p$14 = "none";
    const _p$15 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_reasoning, _p$14);
    return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, { _0: "custom", _1: _M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$15, () => {
      const _p$16 = "auto";
      const _p$17 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_task_intent, _p$16);
      return _p$17;
    }) }], 3));
  };
  v_composer_settings_summary.val = _p$10;
  const _p$11 = (v_root) => {
    const _p$12 = ".mooncode-composer-settings > summary";
    const v_summary = _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "querySelector", [_p$12]);
    const _p$13 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_summary);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$13)) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const v_settings = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_composer_settings_summary.val, [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "dataset"), "reasoning"), () => {
      const _p$14 = "none";
      return _p$14;
    }), _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "dataset"), "taskIntent"), () => {
      const _p$14 = "auto";
      return _p$14;
    })]);
    const _p$14 = "aria-label";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_summary, "setAttribute", [_p$14, _M0FP36vectie14moondesk_2dweb6bridge3get(v_settings, "label")]);
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_summary, "title", _M0FP36vectie14moondesk_2dweb6bridge3get(v_settings, "label"));
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_summary, "dataset");
    const _p$15 = "code.response_settings_summary";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$2, "i18nAriaLabel", _p$15);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_summary, "dataset");
    const _p$16 = "code.response_settings_summary";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "i18nTitle", _p$16);
    _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_summary, "dataset"), "i18nParams", _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_settings, "params")]));
    _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_summary, "dataset"), "custom", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "String"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_settings, "custom")]));
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_update_composer_settings.val = _p$11;
  const _p$12 = (v_title, v_kind, v_options, v_selected, arg_4) => {
    const v_disabled = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_4, () => false);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document");
    const _p$13 = "label";
    const v_label = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "createElement", [_p$13]);
    const _p$14 = `mooncode-composer-control mooncode-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_kind)}-control`;
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_label, "className", _p$14);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document");
    const _p$15 = "span";
    const v_caption = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "createElement", [_p$15]);
    const _p$16 = "mooncode-composer-control-label";
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_caption, "className", _p$16);
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_caption, "textContent", v_title);
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_caption, "dataset");
    let _tmp$5;
    const _p$17 = "model";
    const _p$18 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_kind, _p$17);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$18)) {
      const _p$19 = "code.model";
      _tmp$5 = _p$19;
    } else {
      const _p$19 = "task-intent";
      const _p$20 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_kind, _p$19);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$20)) {
        const _p$21 = "code.task";
        _tmp$5 = _p$21;
      } else {
        const _p$21 = "code.reasoning";
        _tmp$5 = _p$21;
      }
    }
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$4, "i18n", _tmp$5);
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document");
    const _p$19 = "select";
    const v_select = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "createElement", [_p$19]);
    const _p$20 = "mooncode-composer-select";
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_select, "className", _p$20);
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_select, "dataset");
    const _p$21 = `mooncode-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_kind)}-select`;
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$7, "testid", _p$21);
    const _p$22 = "aria-label";
    let _tmp$8;
    const _p$23 = "model";
    const _p$24 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_kind, _p$23);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$24)) {
      const _p$25 = "model";
      _tmp$8 = _p$25;
    } else {
      const _p$25 = "task-intent";
      const _p$26 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_kind, _p$25);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$26)) {
        const _p$27 = "task purpose";
        _tmp$8 = _p$27;
      } else {
        const _p$27 = "reasoning effort";
        _tmp$8 = _p$27;
      }
    }
    const _p$25 = `MoonCode ${_M0FP36vectie14moondesk_2dweb6bridge4text(_tmp$8)}`;
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_select, "setAttribute", [_p$22, _p$25]);
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_select, "dataset");
    let _tmp$10;
    const _p$26 = "model";
    const _p$27 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_kind, _p$26);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$27)) {
      const _p$28 = "code.model_aria";
      _tmp$10 = _p$28;
    } else {
      const _p$28 = "task-intent";
      const _p$29 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_kind, _p$28);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$29)) {
        const _p$30 = "code.task_aria";
        _tmp$10 = _p$30;
      } else {
        const _p$30 = "code.reasoning_aria";
        _tmp$10 = _p$30;
      }
    }
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$9, "i18nAriaLabel", _tmp$10);
    const _p$28 = "aria-label";
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_select, "title", _M0FP36vectie14moondesk_2dweb6bridge4call(v_select, "getAttribute", [_p$28]));
    _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_select, "dataset"), "i18nTitle", _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_select, "dataset"), "i18nAriaLabel"));
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_select, "disabled", v_disabled);
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_options);
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$11 = 0;
    while (true) {
      const _ = _tmp$11;
      if (_ < _bind$4) {
        const item_8854 = _bind$5[_];
        const v_value = _M0FP36vectie14moondesk_2dweb6bridge3get(item_8854, "0");
        const v_text = _M0FP36vectie14moondesk_2dweb6bridge3get(item_8854, "1");
        const v_key = _M0FP36vectie14moondesk_2dweb6bridge3get(item_8854, "2");
        const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document");
        const _p$29 = "option";
        const v_option = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$12, "createElement", [_p$29]);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_option, "value", v_value);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_option, "textContent", v_text);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_key)) {
          _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_option, "dataset"), "i18n", v_key);
        }
        const _p$30 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_value, v_selected);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_option, "selected", _p$30);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_select, "append", [v_option]);
        _tmp$11 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$29 = "change";
    const _p$30 = () => {
      const _p$31 = "[data-runtime=\"mooncode-composer-controls-v1\"]";
      const v_root = _M0FP36vectie14moondesk_2dweb6bridge4call(v_label, "closest", [_p$31]);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_root)) {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_dispatch_control_value.val, [v_root, v_kind, _M0FP36vectie14moondesk_2dweb6bridge3get(v_select, "value")]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_select, "addEventListener", [_p$29, _p$30]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_label, "append", [v_caption, v_select]);
    return v_label;
  };
  v_composer_control.val = _p$12;
  const _p$13 = (v_root) => {
    const v_models = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _p$14 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "HTMLElement"), "prototype"), "isPrototypeOf", [v_root]));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$14)) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "String"), [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "dataset"), "models"), () => {
      const _p$15 = "";
      return _p$15;
    })]);
    const _p$15 = "\n";
    v_models.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "split", [_p$15]), "filter", [_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Boolean")]);
    let v_model_options;
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_models.val, "length"))) {
      const _tmp$3 = v_models.val;
      const _p$16 = (v_value) => {
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "RegExp");
        const _p$17 = "^moongate\\/";
        const _p$18 = "";
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$17, _p$18]);
        const _p$19 = "";
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_value, "replace", [_tmp$5, _p$19]);
        const _p$20 = "";
        return _M0FP36vectie14moondesk_2dweb6bridge4list([v_value, _tmp$6, _p$20]);
      };
      v_model_options = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "map", [_p$16]);
    } else {
      const _p$16 = "";
      const _p$17 = "No models available";
      const _p$18 = "code.no_models";
      v_model_options = _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge4list([_p$16, _p$17, _p$18])]);
    }
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "dataset"), "controlsInstalled");
    const _p$16 = "true";
    const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$16);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$17)) {
      const _p$18 = "[data-testid=\"mooncode-model-select\"]";
      const v_model_select = _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "querySelector", [_p$18]);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "HTMLSelectElement"), "prototype"), "isPrototypeOf", [v_model_select]))) {
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Array");
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_model_select, "options");
        const _p$19 = (v_option) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_option, "value");
        const v_option_values = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "from", [_tmp$5, _p$19]);
        const _p$20 = "\n";
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_option_values, "join", [_p$20]);
        const _p$21 = (arg_0) => _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "0");
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_model_options, "map", [_p$21]);
        const _p$22 = "\n";
        const _p$23 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$6, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "join", [_p$22]));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$23)) {
          const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Array");
          const _p$24 = (arg_0) => {
            const v_value = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "0");
            const v_text = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "1");
            const v_key = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "2");
            const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document");
            const _p$25 = "option";
            const v_option = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "createElement", [_p$25]);
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_option, "value", v_value);
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_option, "textContent", v_text);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_key)) {
              _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_option, "dataset"), "i18n", v_key);
            }
            return v_option;
          };
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_model_select, "replaceChildren", _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "from", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_model_options, "map", [_p$24])])]));
        }
        const _p$24 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_models.val, "length"), 0);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_model_select, "disabled", _p$24);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_model_select, "value", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "dataset"), "selectedModel"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_model_options, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), _M0FP36vectie14moondesk_2dweb6bridge4text(0))));
      }
      const _p$19 = "[data-testid=\"mooncode-task-intent-select\"]";
      const v_task_select = _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "querySelector", [_p$19]);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "HTMLSelectElement"), "prototype"), "isPrototypeOf", [v_task_select]))) {
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_task_select, "value", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "dataset"), "taskIntent"), () => {
          const _p$20 = "auto";
          return _p$20;
        }));
      }
      const _p$20 = "[data-testid=\"mooncode-reasoning-select\"]";
      const v_reasoning_select = _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "querySelector", [_p$20]);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "HTMLSelectElement"), "prototype"), "isPrototypeOf", [v_reasoning_select]))) {
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_reasoning_select, "value", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "dataset"), "reasoning"), () => {
          const _p$21 = "none";
          return _p$21;
        }));
      }
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_update_composer_settings.val, [v_root]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "dataset");
    const _p$18 = "true";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$4, "controlsInstalled", _p$18);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document");
    const _p$19 = "details";
    const v_settings = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "createElement", [_p$19]);
    const _p$20 = "mooncode-composer-settings";
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_settings, "className", _p$20);
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_settings, "dataset");
    const _p$21 = "composer-settings";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$6, "popup", _p$21);
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document");
    const _p$22 = "summary";
    const v_summary = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "createElement", [_p$22]);
    const _p$23 = "mooncode-composer-settings-toggle moon-icon-button";
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_summary, "className", _p$23);
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "iconMarkup");
    const _p$24 = "settings";
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_summary, "innerHTML", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$8, [_p$24]));
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document");
    const _p$25 = "div";
    const v_body = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "createElement", [_p$25]);
    const _p$26 = "mooncode-composer-settings-body";
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_body, "className", _p$26);
    const _tmp$10 = v_composer_control.val;
    const _p$27 = "Reasoning";
    const _p$28 = "reasoning";
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$10, [_p$27, _p$28, v__r_e_a_s_o_n_i_n_g__o_p_t_i_o_n_s.val, _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "dataset"), "reasoning"), () => {
      const _p$29 = "none";
      return _p$29;
    })]);
    const _tmp$12 = v_composer_control.val;
    const _p$29 = "Task purpose";
    const _p$30 = "task-intent";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_body, "append", [_tmp$11, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$12, [_p$29, _p$30, v__t_a_s_k__i_n_t_e_n_t__o_p_t_i_o_n_s.val, _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "dataset"), "taskIntent"), () => {
      const _p$31 = "auto";
      return _p$31;
    })])]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_settings, "append", [v_summary, v_body]);
    const _tmp$13 = v_composer_control.val;
    const _p$31 = "Model";
    const _p$32 = "model";
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "dataset"), "selectedModel"), () => {
      const _p$33 = "";
      return _p$33;
    });
    const _p$33 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_models.val, "length"), 0);
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "prepend", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$13, [_p$31, _p$32, v_model_options, _tmp$14, _p$33]), v_settings]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_update_composer_settings.val, [v_root]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_install_composer_controls.val = _p$13;
  const _p$14 = (v_root) => {
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "HTMLElement"), "prototype");
    const _p$15 = ".mooncode-developer-tools-body";
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "isPrototypeOf", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "querySelector", [_p$15])]);
  };
  v_ensure_developer_tools_shell.val = _p$14;
  const _p$15 = (v_root, v_message) => {
    const _p$16 = "[data-testid=\"mooncode-developer-browser-status\"]";
    const v_status = _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "querySelector", [_p$16]);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_status)) {
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_status, "textContent", v_message);
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_set_status.val = _p$15;
  const _p$16 = (v_root) => {
    const _p$17 = (v_selected) => {
      v_selected_developer_tool.val = v_selected;
      v_selected_developer_tool.val;
      const _p$18 = "[data-developer-tool-tab]";
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "querySelectorAll", [_p$18]));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$4) {
          const item_12222 = _bind$5[_];
          const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_12222, "dataset"), "developerToolTab"), v_selected);
          const v_active = _p$19;
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(item_12222, "classList");
          const _p$20 = "active";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "toggle", [_p$20, v_active]);
          const _p$21 = "aria-selected";
          _M0FP36vectie14moondesk_2dweb6bridge4call(item_12222, "setAttribute", [_p$21, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "String"), [v_active])]);
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$19 = "[data-developer-tool-panel]";
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "querySelectorAll", [_p$19]));
      const _bind$7 = _bind$6.len;
      const _bind$8 = _bind$6.buf;
      let _tmp$3 = 0;
      while (true) {
        const _ = _tmp$3;
        if (_ < _bind$7) {
          const item_12492 = _bind$8[_];
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(item_12492, "classList");
          const _p$20 = "active";
          const _p$21 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_12492, "dataset"), "developerToolPanel"), v_selected);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "toggle", [_p$20, _p$21]);
          _tmp$3 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$20 = "compare";
      const _p$21 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_selected, _p$20);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$21)) {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_load_compare.val, [v_root]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const v_select = _p$17;
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_select, [v_selected_developer_tool.val]);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "dataset"), "developerTabsInstalled");
    const _p$18 = "true";
    const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$18);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$19)) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "dataset");
    const _p$20 = "true";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "developerTabsInstalled", _p$20);
    const _p$21 = "click";
    const _p$22 = (v_event) => {
      let v_tab;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Element"), "prototype"), "isPrototypeOf", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")]))) {
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target");
        const _p$23 = "[data-developer-tool-tab]";
        v_tab = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "closest", [_p$23]);
      } else {
        v_tab = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
      }
      const _p$23 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "HTMLButtonElement"), "prototype"), "isPrototypeOf", [v_tab]));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$23)) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_select, [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_tab, "dataset"), "developerToolTab")]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "addEventListener", [_p$21, _p$22]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_install_tabs.val = _p$16;
  const _p$17 = (v_root) => {
    const _p$18 = "[data-developer-terminal-form]";
    const v_form = _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "querySelector", [_p$18]);
    const _p$19 = "[data-testid=\"mooncode-developer-terminal-input\"]";
    const v_input = _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "querySelector", [_p$19]);
    const _p$20 = "[data-testid=\"mooncode-developer-terminal-status\"]";
    const v_status = _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "querySelector", [_p$20]);
    const _p$21 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "HTMLFormElement"), "prototype"), "isPrototypeOf", [v_form]));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$21, () => {
      const _p$22 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "HTMLInputElement"), "prototype"), "isPrototypeOf", [v_input]));
      return _p$22;
    }))) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const _p$22 = "submit";
    const _p$23 = (v_event) => {
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "preventDefault", []);
      const v_prompt = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_moon_code_command_request.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_input, "value")]);
      const _p$24 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_prompt);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$24)) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document");
      const _p$25 = "[data-testid=\"mooncode-input\"]";
      const v_composer = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$25]);
      const _p$26 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "HTMLTextAreaElement"), "prototype"), "isPrototypeOf", [v_composer]));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$26)) {
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_status)) {
          const _p$27 = "MoonCode composer is unavailable";
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_status, "textContent", _p$27);
        }
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_composer, "value"), "trim", []))) {
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_status)) {
          const _p$27 = "MoonCode already has a draft; finish or clear it before sending this command";
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_status, "textContent", _p$27);
        }
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_composer, "focus", []);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_composer, "value", v_prompt);
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "InputEvent");
      const _p$27 = "input";
      const _tmp$4 = { _0: "bubbles", _1: true };
      const _tmp$5 = { _0: "composed", _1: true };
      const _p$28 = "insertText";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_composer, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$3, [_p$27, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, { _0: "inputType", _1: _p$28 }, { _0: "data", _1: v_prompt }], 4))])]);
      const _p$29 = "";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_input, "value", _p$29);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_status)) {
        const _p$30 = "Command request prepared for MoonCode";
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_status, "textContent", _p$30);
      }
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "requestAnimationFrame");
      const _p$30 = () => {
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document");
        const _p$31 = "[data-testid=\"mooncode-send\"]";
        const v_send = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "querySelector", [_p$31]);
        const _p$32 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "HTMLButtonElement"), "prototype"), "isPrototypeOf", [v_send]));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$32, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_send, "disabled")))) {
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_status)) {
            const _p$33 = "Command request is in the MoonCode composer; review and send it there";
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_status, "textContent", _p$33);
          }
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_composer, "focus", []);
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        }
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_send, "click", []);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_status)) {
          const _p$33 = "Command request sent through MoonCode";
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_status, "textContent", _p$33);
        }
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [_p$30]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_form, "addEventListener", [_p$22, _p$23]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_install_terminal.val = _p$17;
  const _p$18 = (v_root) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "dataset"), "compareInstalled");
    const _p$19 = "true";
    const _p$20 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$19);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$20, () => {
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "dataset"), "compareLoading");
      const _p$21 = "true";
      const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$21);
      return _p$22;
    }))) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
    }
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "dataset");
    const _p$21 = "true";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "compareLoading", _p$21);
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "load:./mooncode-compare-runtime.js"), []), (_cont_param) => {
        let _err;
        _L: {
          const _bind$5 = _M0FP36vectie14moondesk_2dweb39mooncode__developer__tools__runtime__js10initializeN16_2aasync__driverS907(new _M0DTP36vectie14moondesk_2dweb39mooncode__developer__tools__runtime__js81_24vectie_2fmoondesk_2dweb_2fmooncode__developer__tools__runtime__js_2einitializeL5StateS3168State__0(_cont_param, v_root));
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
            _cont$2(_payload);
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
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
        return _M0FP36vectie14moondesk_2dweb39mooncode__developer__tools__runtime__js10initializeN16_2aasync__driverS907(new _M0DTP36vectie14moondesk_2dweb39mooncode__developer__tools__runtime__js81_24vectie_2fmoondesk_2dweb_2fmooncode__developer__tools__runtime__js_2einitializeL5StateS3168State__0(_payload, v_root));
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP36vectie14moondesk_2dweb39mooncode__developer__tools__runtime__js10initializeN16_2aasync__driverS906(new _M0DTP36vectie14moondesk_2dweb39mooncode__developer__tools__runtime__js81_24vectie_2fmoondesk_2dweb_2fmooncode__developer__tools__runtime__js_2einitializeL5StateS3128State__0(_cont_param, v_root));
        let _tmp$4;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$4 = _ok._0;
        } else {
          const _err$2 = _bind$4;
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
      return _M0FP36vectie14moondesk_2dweb39mooncode__developer__tools__runtime__js10initializeN16_2aasync__driverS906(new _M0DTP36vectie14moondesk_2dweb39mooncode__developer__tools__runtime__js81_24vectie_2fmoondesk_2dweb_2fmooncode__developer__tools__runtime__js_2einitializeL5StateS3128State__0(_payload, v_root));
    }
  });
  v_load_compare.val = _p$18;
  const _p$19 = (arg_0) => {
    const v_scope = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_0, () => _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document"));
    const _p$20 = "[data-mooncode-compare-from]";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(v_scope, "querySelectorAll", [_p$20]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$4) {
        const item_15250 = _bind$5[_];
        _L: {
          const _p$21 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "HTMLButtonElement"), "prototype"), "isPrototypeOf", [item_15250]));
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$21, () => {
            const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_15250, "dataset"), "compareActionInstalled");
            const _p$22 = "true";
            const _p$23 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$22);
            return _p$23;
          }))) {
            break _L;
          }
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(item_15250, "dataset");
          const _p$22 = "true";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "compareActionInstalled", _p$22);
          const _p$23 = "click";
          const _p$24 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
            const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document");
            const _p$25 = "[data-runtime=\"mooncode-developer-tools-v1\"]";
            const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$4, "querySelector", [_p$25]);
            let v_root;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              v_root = _ok._0;
            } else {
              return _bind$6;
            }
            const _p$26 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "HTMLDetailsElement"), "prototype"), "isPrototypeOf", [v_root]));
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$26)) {
              return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
            }
            v_developer_tools_open.val = true;
            v_developer_tools_open.val;
            const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "globalThis"), "sessionStorage");
            const _tmp$6 = v__d_e_v_e_l_o_p_e_r__t_o_o_l_s__o_p_e_n__k_e_y.val;
            const _p$27 = "true";
            const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge19checked__method__if(_tmp$5, "setItem", [_tmp$6, _p$27]);
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _ok._0;
            } else {
              return _bind$7;
            }
            const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_load_compare.val, [v_root]);
            let _tmp$7;
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              _tmp$7 = _ok._0;
            } else {
              return _bind$8;
            }
            const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$7, (_cont_param) => {
              let _err;
              _L$2: {
                const _bind$10 = _M0FP36vectie14moondesk_2dweb39mooncode__developer__tools__runtime__js10initializeN16_2aasync__driverS908(new _M0DTP36vectie14moondesk_2dweb39mooncode__developer__tools__runtime__js95_24vectie_2fmoondesk_2dweb_2fmooncode__developer__tools__runtime__js_2einitialize_2e_2acontinueL5StateS3428State__1(_cont_param, bindings, item_15250, v_root, _cont, _err_cont));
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
              return _M0FP36vectie14moondesk_2dweb39mooncode__developer__tools__runtime__js10initializeN16_2aasync__driverS908(new _M0DTP36vectie14moondesk_2dweb39mooncode__developer__tools__runtime__js95_24vectie_2fmoondesk_2dweb_2fmooncode__developer__tools__runtime__js_2einitialize_2e_2acontinueL5StateS3428State__1(_payload, bindings, item_15250, v_root, _cont, _err_cont));
            } else {
              return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
            }
          });
          _M0FP36vectie14moondesk_2dweb6bridge4call(item_15250, "addEventListener", [_p$23, _p$24]);
          break _L;
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_install_compare_from_actions.val = _p$19;
  const _p$20 = (v_root) => {
    const _p$21 = "[data-developer-tool-panel=\"browser\"]";
    const v_panel = _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "querySelector", [_p$21]);
    const _p$22 = "[data-testid=\"mooncode-developer-browser-frame\"]";
    const v_frame = _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "querySelector", [_p$22]);
    const _p$23 = "[data-testid=\"mooncode-developer-browser-address\"]";
    const v_address = _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "querySelector", [_p$23]);
    const _p$24 = "[data-developer-browser-address-form]";
    const v_form = _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "querySelector", [_p$24]);
    const _p$25 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "HTMLElement"), "prototype"), "isPrototypeOf", [v_panel]));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$25, () => {
      const _p$26 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "HTMLIFrameElement"), "prototype"), "isPrototypeOf", [v_frame]));
      return _p$26;
    }), () => {
      const _p$26 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "HTMLInputElement"), "prototype"), "isPrototypeOf", [v_address]));
      return _p$26;
    }), () => {
      const _p$26 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "HTMLFormElement"), "prototype"), "isPrototypeOf", [v_form]));
      return _p$26;
    }))) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const v_initial = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_normalize_developer_browser_url.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "dataset"), "initialUrl")]), () => {
      const _p$26 = "about:blank";
      return _p$26;
    });
    const v_history = _M0FP36vectie14moondesk_2dweb6bridge4list([v_initial]);
    const v_cursor = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _p$26 = () => {
      const _p$27 = "[data-developer-browser-action=\"back\"]";
      const v_back = _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "querySelector", [_p$27]);
      const _p$28 = "[data-developer-browser-action=\"forward\"]";
      const v_forward = _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "querySelector", [_p$28]);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "HTMLButtonElement"), "prototype"), "isPrototypeOf", [v_back]))) {
        const _p$29 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_cursor.val, 0);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_back, "disabled", _p$29);
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "HTMLButtonElement"), "prototype"), "isPrototypeOf", [v_forward]))) {
        const _tmp$2 = v_cursor.val;
        const _p$29 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_history, "length")) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
        const _p$30 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_tmp$2, _p$29, ">=");
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_forward, "disabled", _p$30);
      }
      const v_target = _M0FP36vectie14moondesk_2dweb6bridge3get(v_history, _M0FP36vectie14moondesk_2dweb6bridge4text(v_cursor.val));
      const v_has_page = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Boolean"), [_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_target, () => {
        const _p$29 = "about:blank";
        const _p$30 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_target, _p$29);
        return _p$30;
      })]);
      const _p$29 = "reload";
      const _p$30 = "open-external";
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$29, _p$30]));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$4) {
          const item_17114 = _bind$5[_];
          const _p$31 = `[data-developer-browser-action=\"${_M0FP36vectie14moondesk_2dweb6bridge4text(item_17114)}\"]`;
          const v_control = _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "querySelector", [_p$31]);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_control)) {
            const _p$32 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_has_page);
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_control, "disabled", _p$32);
          }
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$31 = "button";
      const v_go = _M0FP36vectie14moondesk_2dweb6bridge4call(v_form, "querySelector", [_p$31]);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_go)) {
        const _p$32 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_address, "value"), "trim", []));
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_go, "disabled", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$32, () => {
          const _p$33 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_normalize_developer_browser_url.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_address, "value")]));
          return _p$33;
        }));
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_panel, "dataset"), "hasPage", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "String"), [v_has_page]));
      const _p$32 = "[data-pick-code-element]";
      const v_picker = _M0FP36vectie14moondesk_2dweb6bridge4call(v_panel, "querySelector", [_p$32]);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_picker)) {
        const _p$33 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_has_page);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_picker, "disabled", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$33, () => {
          const _p$34 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "URL"), [v_target, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "location"), "href")]), "origin"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "location"), "origin"));
          return _p$34;
        }));
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const v_update_buttons = _p$26;
    const _p$27 = "input";
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_address, "addEventListener", [_p$27, v_update_buttons]);
    const _p$28 = (v_target, arg_1) => {
      const group_17738 = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
      const v_record = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(_M0FP36vectie14moondesk_2dweb6bridge3get(group_17738, "record"), () => true);
      const v_normalized = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_normalize_developer_browser_url.val, [v_target]);
      const _p$29 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_normalized);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$29)) {
        const _tmp$2 = v_set_status.val;
        const _p$30 = "Only HTTP and HTTPS preview addresses are supported";
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [v_root, _p$30]);
        const _p$31 = "aria-invalid";
        const _p$32 = "true";
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_address, "setAttribute", [_p$31, _p$32]);
        return false;
      }
      const _p$30 = "aria-invalid";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_address, "removeAttribute", [_p$30]);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_record, () => {
        const _p$31 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_normalized, _M0FP36vectie14moondesk_2dweb6bridge3get(v_history, _M0FP36vectie14moondesk_2dweb6bridge4text(v_cursor.val)));
        return _p$31;
      }))) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_history, "splice", [_M0FP36vectie14moondesk_2dweb6bridge3add(v_cursor.val, 1)]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_history, "push", [v_normalized]);
        const _p$31 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_history, "length")) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
        v_cursor.val = _p$31;
        v_cursor.val;
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_address, "value", v_normalized);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_frame, "src", v_normalized);
      const _tmp$2 = v_set_status.val;
      let _tmp$3;
      const _p$31 = "about:blank";
      const _p$32 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_normalized, _p$31);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$32)) {
        const _p$33 = "Enter a preview address";
        _tmp$3 = _p$33;
      } else {
        const _p$33 = "Loading isolated preview";
        _tmp$3 = _p$33;
      }
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [v_root, _tmp$3]);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_update_buttons, []);
      return true;
    };
    const v_load = _p$28;
    const _p$29 = "submit";
    const _p$30 = (v_event) => {
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "preventDefault", []);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_load, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_address, "value")]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_form, "addEventListener", [_p$29, _p$30]);
    const _p$31 = "click";
    const _p$32 = (v_event) => {
      let v_action;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Element"), "prototype"), "isPrototypeOf", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")]))) {
        const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target");
        const _p$33 = "[data-developer-browser-action]";
        v_action = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "closest", [_p$33]);
      } else {
        v_action = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
      }
      const _p$33 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "HTMLButtonElement"), "prototype"), "isPrototypeOf", [v_action]));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$33)) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const checked_18746 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_action, "dataset"), "developerBrowserAction");
      const _p$34 = "back";
      if (_M0FP36vectie14moondesk_2dweb6bridge5equal(checked_18746, _p$34)) {
        const _p$35 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_cursor.val, 0, ">");
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$35)) {
          const _p$36 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_cursor.val) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
          v_cursor.val = _p$36;
          v_cursor.val;
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_load, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_history, _M0FP36vectie14moondesk_2dweb6bridge4text(v_cursor.val)), _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "record", _1: false }], 1))]);
        }
      } else {
        const _p$35 = "forward";
        if (_M0FP36vectie14moondesk_2dweb6bridge5equal(checked_18746, _p$35)) {
          const _tmp$2 = v_cursor.val;
          const _p$36 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_history, "length")) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
          const _p$37 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_tmp$2, _p$36, "<");
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$37)) {
            v_cursor.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_cursor.val, 1);
            v_cursor.val;
            _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_load, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_history, _M0FP36vectie14moondesk_2dweb6bridge4text(v_cursor.val)), _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "record", _1: false }], 1))]);
          }
        } else {
          const _p$36 = "reload";
          if (_M0FP36vectie14moondesk_2dweb6bridge5equal(checked_18746, _p$36)) {
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_frame, "src", _M0FP36vectie14moondesk_2dweb6bridge3get(v_history, _M0FP36vectie14moondesk_2dweb6bridge4text(v_cursor.val)));
            const _tmp$2 = v_set_status.val;
            const _p$37 = "Reloading isolated preview";
            _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [v_root, _p$37]);
          } else {
            const _p$37 = "open-external";
            if (_M0FP36vectie14moondesk_2dweb6bridge5equal(checked_18746, _p$37)) {
              const v_target = _M0FP36vectie14moondesk_2dweb6bridge3get(v_history, _M0FP36vectie14moondesk_2dweb6bridge4text(v_cursor.val));
              const _p$38 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_target);
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$38, () => {
                const _p$39 = "about:blank";
                const _p$40 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_target, _p$39);
                return _p$40;
              }))) {
                const _tmp$2 = v_set_status.val;
                const _p$39 = "Enter a valid HTTP or HTTPS address first";
                _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [v_root, _p$39]);
              }
              const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "globalThis");
              const _p$39 = "_blank";
              const _p$40 = "noopener,noreferrer";
              _M0FP36vectie14moondesk_2dweb6bridge10method__if(_tmp$2, "open", [v_target, _p$39, _p$40]);
              const _tmp$3 = v_set_status.val;
              const _p$41 = "Opened current address externally";
              _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$3, [v_root, _p$41]);
            }
          }
        }
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "addEventListener", [_p$31, _p$32]);
    const _p$33 = "load";
    const _p$34 = () => {
      const _tmp$2 = v_set_status.val;
      let _tmp$3;
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_frame, "src");
      const _p$35 = "about:blank";
      const _p$36 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$4, _p$35);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$36)) {
        const _p$37 = "Enter a preview address";
        _tmp$3 = _p$37;
      } else {
        const _p$37 = "Ready · isolated preview";
        _tmp$3 = _p$37;
      }
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [v_root, _tmp$3]);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_update_buttons, []);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_frame, "addEventListener", [_p$33, _p$34]);
    const _p$35 = "error";
    const _p$36 = () => {
      const _tmp$2 = v_set_status.val;
      const _p$37 = "Preview could not be loaded. Check the address and retry.";
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [v_root, _p$37]);
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_frame, "addEventListener", [_p$35, _p$36]);
    let _tmp$2;
    const _p$37 = "about:blank";
    const _p$38 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_initial, _p$37);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$38)) {
      const _p$39 = "";
      _tmp$2 = _p$39;
    } else {
      _tmp$2 = v_initial;
    }
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_address, "value", _tmp$2);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_update_buttons, []);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_install_browser.val = _p$20;
  const _p$21 = (v_root) => {
    const _p$22 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "HTMLElement"), "prototype"), "isPrototypeOf", [v_root]));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$22)) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const _p$23 = "terminal";
    const _p$24 = "browser";
    const _p$25 = "compare";
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$23, _p$24, _p$25]), "includes", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "dataset"), "preferredTool")]))) {
      v_selected_developer_tool.val = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "dataset"), "preferredTool");
      v_selected_developer_tool.val;
    }
    const v_shell_ready = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_ensure_developer_tools_shell.val, [v_root]);
    const _p$26 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_shell_ready);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$26, () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "dataset"), "developerToolsInstalled");
      const _p$27 = "true";
      const _p$28 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$27);
      return _p$28;
    }))) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "dataset");
    const _p$27 = "true";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$2, "developerToolsInstalled", _p$27);
    _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "dataset"), "compareInstalled");
    _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "dataset"), "compareLoading");
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "load:./mooncode-terminal-evidence-runtime.js"), []);
    const _p$28 = (arg_0) => {
      const v_project_command_evidence = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "projectCommandEvidence");
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_project_command_evidence, [v_root]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "then", [_p$28]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_install_tabs.val, [v_root]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_install_terminal.val, [v_root]);
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "load:./mooncode-terminal-runtime.js"), []);
    const _p$29 = (arg_0) => {
      const v_install_moon_code_terminal = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "installMoonCodeTerminal");
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_install_moon_code_terminal, [v_root]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "then", [_p$29]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_install_browser.val, [v_root]);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "load:./mooncode-browser-evidence-runtime.js"), []);
    const _p$30 = (arg_0) => {
      const v_install_moon_code_browser_evidence = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "installMoonCodeBrowserEvidence");
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_install_moon_code_browser_evidence, [v_root]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "then", [_p$30]);
    v_developer_tools_open.val = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(v_developer_tools_open.val, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "open")), () => {
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge10method__if(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "globalThis"), "sessionStorage"), "getItem", [v__d_e_v_e_l_o_p_e_r__t_o_o_l_s__o_p_e_n__k_e_y.val]);
      const _p$31 = "true";
      const _p$32 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$6, _p$31);
      return _p$32;
    });
    v_developer_tools_open.val;
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_root, "open", v_developer_tools_open.val);
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "dataset"), "developerToggleInstalled");
    const _p$31 = "true";
    const _p$32 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$6, _p$31);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$32)) {
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "dataset");
      const _p$33 = "true";
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$7, "developerToggleInstalled", _p$33);
      const _p$34 = "toggle";
      const _p$35 = () => {
        v_developer_tools_open.val = _M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "open");
        v_developer_tools_open.val;
        _M0FP36vectie14moondesk_2dweb6bridge10method__if(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "globalThis"), "sessionStorage"), "setItem", [v__d_e_v_e_l_o_p_e_r__t_o_o_l_s__o_p_e_n__k_e_y.val, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "String"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_root, "open")])]);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_root, "addEventListener", [_p$34, _p$35]);
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_install_root.val = _p$21;
  const _p$22 = (arg_0) => {
    const v_scope = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_0, () => _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document"));
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_enhance_tool_transcript.val, [v_scope]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_install_compare_from_actions.val, [v_scope]);
    const _p$23 = "[data-runtime=\"mooncode-composer-controls-v1\"]";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(v_scope, "querySelectorAll", [_p$23]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$4) {
        const item_21490 = _bind$5[_];
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_install_composer_controls.val, [item_21490]);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$24 = "[data-runtime=\"mooncode-developer-tools-v1\"]";
    const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(v_scope, "querySelectorAll", [_p$24]));
    const _bind$7 = _bind$6.len;
    const _bind$8 = _bind$6.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$7) {
        const item_21625 = _bind$8[_];
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_install_root.val, [item_21625]);
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_install_moon_code_developer_tools.val = _p$22;
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Set");
  const _p$23 = "http:";
  const _p$24 = "https:";
  v__h_t_t_p__p_r_o_t_o_c_o_l_s.val = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_M0FP36vectie14moondesk_2dweb6bridge4list([_p$23, _p$24])]);
  const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "Set");
  const _p$25 = "running";
  const _p$26 = "queued";
  const _p$27 = "pending";
  const _p$28 = "failed";
  const _p$29 = "cancelled";
  const _p$30 = "rejected";
  const _p$31 = "reverted";
  const _p$32 = "stale";
  v__o_p_e_n__t_o_o_l__s_t_a_t_e_s.val = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$3, [_M0FP36vectie14moondesk_2dweb6bridge4list([_p$25, _p$26, _p$27, _p$28, _p$29, _p$30, _p$31, _p$32])]);
  const _p$33 = "none";
  const _p$34 = "Auto";
  const _p$35 = "code.reasoning_auto";
  const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$33, _p$34, _p$35]);
  const _p$36 = "minimal";
  const _p$37 = "Minimal";
  const _p$38 = "code.reasoning_minimal";
  const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$36, _p$37, _p$38]);
  const _p$39 = "low";
  const _p$40 = "Low";
  const _p$41 = "code.reasoning_low";
  const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$39, _p$40, _p$41]);
  const _p$42 = "medium";
  const _p$43 = "Medium";
  const _p$44 = "code.reasoning_medium";
  const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$42, _p$43, _p$44]);
  const _p$45 = "high";
  const _p$46 = "High";
  const _p$47 = "code.reasoning_high";
  const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$45, _p$46, _p$47]);
  const _p$48 = "xhigh";
  const _p$49 = "Extra high";
  const _p$50 = "code.reasoning_xhigh";
  v__r_e_a_s_o_n_i_n_g__o_p_t_i_o_n_s.val = _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$48, _p$49, _p$50])]);
  const _p$51 = "auto";
  const _p$52 = "Auto";
  const _p$53 = "code.task_auto";
  const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$51, _p$52, _p$53]);
  const _p$54 = "read_only";
  const _p$55 = "Review only";
  const _p$56 = "code.task_read_only";
  const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$54, _p$55, _p$56]);
  const _p$57 = "workspace_change";
  const _p$58 = "Make changes";
  const _p$59 = "code.task_workspace_change";
  v__t_a_s_k__i_n_t_e_n_t__o_p_t_i_o_n_s.val = _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$9, _tmp$10, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$57, _p$58, _p$59])]);
  v_developer_tools_open.val = false;
  const _p$60 = "terminal";
  v_selected_developer_tool.val = _p$60;
  const _p$61 = "moondesk.mooncode.developerToolsOpen";
  v__d_e_v_e_l_o_p_e_r__t_o_o_l_s__o_p_e_n__k_e_y.val = _p$61;
  let _tmp$11;
  if (!_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "defer_start"))) {
    const _p$62 = _M0FP36vectie14moondesk_2dweb6bridge4kind(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document"));
    const _p$63 = "undefined";
    const _p$64 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_p$62, _p$63);
    _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge5truth(_p$64);
  } else {
    _tmp$11 = false;
  }
  if (_tmp$11) {
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_install_moon_code_developer_tools.val, []);
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "MutationObserver");
    const _p$62 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_install_moon_code_developer_tools.val, []);
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$12, [_p$62]);
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge11environment(bindings, "document"), "documentElement");
    const _tmp$15 = { _0: "childList", _1: true };
    const _tmp$16 = { _0: "subtree", _1: true };
    const _tmp$17 = { _0: "attributes", _1: true };
    const _p$63 = "data-models";
    const _p$64 = "data-selected-model";
    const _p$65 = "data-task-intent";
    const _p$66 = "data-reasoning";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$13, "observe", [_tmp$14, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$15, _tmp$16, _tmp$17, { _0: "attributeFilter", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_p$63, _p$64, _p$65, _p$66]) }], 4))]);
  }
  const observer = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "observe");
  if (_M0FP36vectie14moondesk_2dweb6bridge7present(observer)) {
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(observer, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "installBrowser", _1: v_install_browser.val }], 1))]);
  }
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "normalizeDeveloperBrowserUrl", _1: v_normalize_developer_browser_url.val }, { _0: "moonCodeCommandRequest", _1: v_moon_code_command_request.val }, { _0: "moonCodeToolStateOpens", _1: v_moon_code_tool_state_opens.val }, { _0: "composerSettingsSummary", _1: v_composer_settings_summary.val }, { _0: "installComposerControls", _1: v_install_composer_controls.val }, { _0: "installMoonCodeDeveloperTools", _1: v_install_moon_code_developer_tools.val }], 6));
}
export { _M0FP36vectie14moondesk_2dweb39mooncode__developer__tools__runtime__js10initialize as initialize }
