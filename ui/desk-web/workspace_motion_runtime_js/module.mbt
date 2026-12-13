///|
/// ui/rabbita-desk/workspace-motion-runtime.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_scheduled : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_last_surface_key : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_pinned_to_bottom : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_active_session_id : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_last_transcript_scroll_height : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_last_transcript_count : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_prepend_anchor : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_user_scrolled_up : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_load_earlier_cooldown_until : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_last_observed_tail : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_tail_resize_observer : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_previous_scroll_top : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_last_user_scroll_gesture_at : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_seen_transcript_keys : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_observed_transcript_lists : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_transcript_item_key : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_animate_new_transcript_items : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_scroll_list_to_bottom : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_pin_transcript_bottom_now_and_after_paint : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v_observe_tail_element : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_trigger_progressive_load_earlier : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sync_transcript_scroll : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_bind_smooth_disclosures : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sync_composer_auto_grow : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_is_embedded_in_host : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_prefers_reduced_motion : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sync_mode_indicator : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_pulse_destination_entrance : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_wiki_pinned_to_bottom : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_wiki_previous_scroll_top : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_wiki_last_scroll_height : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_wiki_last_user_gesture_at : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sync_wiki_chat_scroll : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_enhance : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_schedule : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_install_workspace_motion : Ref[@bridge.V] = Ref(@bridge.missing)
  v_transcript_item_key.val = @bridge.value((
    v_el : @bridge.V,
    v_index : @bridge.V,
  ) => {
    let v_item_id : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_role : Ref[@bridge.V] = Ref(@bridge.missing)
    v_item_id.val = @bridge.alternative(
      @bridge.get(@bridge.get(v_el, "dataset"), "itemId"),
      () => @bridge.value(""),
    )
    if @bridge.truth(v_item_id.val) {
      return v_item_id.val
    }
    v_role.val = @bridge.alternative(
      @bridge.alternative(@bridge.get(@bridge.get(v_el, "dataset"), "role"), () => {
        @bridge.get(@bridge.get(v_el, "dataset"), "testid")
      }),
      () => @bridge.value("row"),
    )
    let v_turn : @bridge.V = @bridge.alternative(
      @bridge.alternative(
        @bridge.get(@bridge.get(v_el, "dataset"), "clientTurnId"),
        () => @bridge.get(@bridge.get(v_el, "dataset"), "commandId"),
      ),
      () => @bridge.value(""),
    )
    return @bridge.value(
      "" +
      @bridge.text(v_role.val) +
      ":" +
      @bridge.text(@bridge.alternative(v_turn, () => v_index)) +
      "",
    )
  })
  v_animate_new_transcript_items.val = @bridge.value((
    v_list : @bridge.V,
    v_session_id : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_skip_animation : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.value(false)
    })
    let v_children : Ref[@bridge.V] = Ref(@bridge.missing)
    if @bridge.truth(@bridge.invoke(v_prefers_reduced_motion.val, [])) {
      return @bridge.missing
    }
    let v_key : @bridge.V = @bridge.alternative(v_session_id, () => {
      @bridge.value("__default__")
    })
    let mut v_seen : @bridge.V = @bridge.call(
      v_seen_transcript_keys.val,
      "get",
      [v_key],
    )
    let v_initial_load : @bridge.V = @bridge.value(!@bridge.truth(v_seen))
    if @bridge.truth(@bridge.value(!@bridge.truth(v_seen))) {
      ({
        v_seen = @bridge.construct(@bridge.global("Set"), [])
        v_seen
      })
      |> ignore
      @bridge.call(v_seen_transcript_keys.val, "set", [v_key, v_seen]) |> ignore
    }
    v_children.val = @bridge.alternative(@bridge.get(v_list, "children"), () => {
      @bridge.list([])
    })
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      while @bridge.truth(
              @bridge.value(
                @bridge.compare(v_i, @bridge.get(v_children.val, "length"), "<"),
              ),
            ) {
        let v_el : @bridge.V = @bridge.get(v_children.val, @bridge.text(v_i))
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(@bridge.get(v_el, "dataset"), "testid"),
                @bridge.value("mooncode-load-earlier"),
              ),
            ),
          ) {
          ({
            let prior = v_i
            ({
              v_i = @bridge.add(v_i, @bridge.value(1))
              v_i
            })
            |> ignore
            prior
          })
          |> ignore
          continue
        }
        let v_id : @bridge.V = @bridge.invoke(v_transcript_item_key.val, [
          v_el, v_i,
        ])
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.call(v_seen, "has", [v_id]))),
          ) {
          @bridge.call(v_seen, "add", [v_id]) |> ignore
          if @bridge.truth(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.value(!@bridge.truth(v_initial_load)),
                    () => @bridge.value(!@bridge.truth(v_skip_animation)),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        v_i,
                        @bridge.value(
                          @bridge.number(@bridge.get(v_children.val, "length")) -
                          @bridge.number(@bridge.value(2)),
                        ),
                        ">=",
                      ),
                    )
                  },
                ),
                () => @bridge.get(v_el, "dataset"),
              ),
            ) {
            @bridge.put(
              @bridge.get(v_el, "dataset"),
              "mdNew",
              @bridge.value("true"),
            )
            |> ignore
            @bridge.invoke(@bridge.global("setTimeout"), [
              @bridge.value(() => {
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(@bridge.get(v_el, "dataset"), "mdNew"),
                        @bridge.value("true"),
                      ),
                    ),
                  ) {
                  @bridge.remove(@bridge.get(v_el, "dataset"), "mdNew")
                  |> ignore
                }
                @bridge.missing
              }),
              @bridge.value(240),
            ])
            |> ignore
          }
        }
        ({
          let prior = v_i
          ({
            v_i = @bridge.add(v_i, @bridge.value(1))
            v_i
          })
          |> ignore
          prior
        })
        |> ignore
      }
    }
    @bridge.missing
  })
  v_scroll_list_to_bottom.val = @bridge.value((v_list : @bridge.V) => {
    if @bridge.truth(@bridge.value(!@bridge.truth(v_list))) {
      return @bridge.missing
    }
    @bridge.put(v_list, "scrollTop", @bridge.get(v_list, "scrollHeight"))
    |> ignore
    ({
      v_previous_scroll_top.val = @bridge.get(v_list, "scrollTop")
      v_previous_scroll_top.val
    })
    |> ignore
    ({
      v_last_transcript_scroll_height.val = @bridge.get(v_list, "scrollHeight")
      v_last_transcript_scroll_height.val
    })
    |> ignore
    @bridge.missing
  })
  v_pin_transcript_bottom_now_and_after_paint.val = @bridge.value((
    v_list : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_list)), () => {
            @bridge.value(!@bridge.truth(v_pinned_to_bottom.val))
          }),
          () => v_prepend_anchor.val,
        ),
      ) {
      return @bridge.missing
    }
    @bridge.invoke(v_scroll_list_to_bottom.val, [v_list]) |> ignore
    @bridge.invoke(@bridge.global("requestAnimationFrame"), [
      @bridge.value(() => {
        if @bridge.truth(
            @bridge.and_then(
              @bridge.and_then(v_pinned_to_bottom.val, () => {
                @bridge.value(!@bridge.truth(v_prepend_anchor.val))
              }),
              () => @bridge.get(v_list, "isConnected"),
            ),
          ) {
          @bridge.invoke(v_scroll_list_to_bottom.val, [v_list]) |> ignore
          @bridge.invoke(@bridge.global("setTimeout"), [
            @bridge.value(() => {
              if @bridge.truth(
                  @bridge.and_then(
                    @bridge.and_then(v_pinned_to_bottom.val, () => {
                      @bridge.value(!@bridge.truth(v_prepend_anchor.val))
                    }),
                    () => @bridge.get(v_list, "isConnected"),
                  ),
                ) {
                @bridge.invoke(v_scroll_list_to_bottom.val, [v_list]) |> ignore
              }
              @bridge.missing
            }),
            @bridge.value(90),
          ])
          |> ignore
        }
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.missing
  })
  v_observe_tail_element.val = @bridge.value((v_list : @bridge.V) => {
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.value(@bridge.kind(@bridge.global("ResizeObserver"))),
            @bridge.value("undefined"),
          ),
        ),
      ) {
      return @bridge.missing
    }
    let v_tail : @bridge.V = @bridge.get(v_list, "lastElementChild")
    if @bridge.truth(
        @bridge.alternative(@bridge.value(!@bridge.truth(v_tail)), () => {
          @bridge.value(@bridge.equal(v_tail, v_last_observed_tail.val))
        }),
      ) {
      return @bridge.missing
    }
    if @bridge.truth(v_tail_resize_observer.val) {
      match
        @bridge.attempt(() => {
          @bridge.call(v_tail_resize_observer.val, "disconnect", []) |> ignore
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) => ()
      }
    }
    ({
      v_last_observed_tail.val = v_tail
      v_last_observed_tail.val
    })
    |> ignore
    ({
      v_tail_resize_observer.val = @bridge.construct(
        @bridge.global("ResizeObserver"),
        [
          @bridge.value(() => {
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.and_then(v_pinned_to_bottom.val, () => {
                    @bridge.value(!@bridge.truth(v_prepend_anchor.val))
                  }),
                  () => @bridge.get(v_list, "isConnected"),
                ),
              ) {
              @bridge.invoke(v_scroll_list_to_bottom.val, [v_list]) |> ignore
            }
            @bridge.missing
          }),
        ],
      )
      v_tail_resize_observer.val
    })
    |> ignore
    @bridge.call(v_tail_resize_observer.val, "observe", [v_tail]) |> ignore
    @bridge.missing
  })
  v_trigger_progressive_load_earlier.val = @bridge.value((v_list : @bridge.V) => {
    let v_now : Ref[@bridge.V] = Ref(@bridge.missing)
    v_now.val = @bridge.call(@bridge.global("Date"), "now", [])
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(v_now.val, v_load_earlier_cooldown_until.val, "<"),
        ),
      ) {
      return @bridge.missing
    }
    let v_btn : @bridge.V = @bridge.call(v_list, "querySelector", [
      @bridge.value("[data-testid=\"mooncode-load-earlier\"]"),
    ])
    if @bridge.truth(
        @bridge.alternative(@bridge.value(!@bridge.truth(v_btn)), () => {
          @bridge.get(v_btn, "disabled")
        }),
      ) {
      return @bridge.missing
    }
    ({
      v_load_earlier_cooldown_until.val = @bridge.add(
        v_now.val,
        @bridge.value(260),
      )
      v_load_earlier_cooldown_until.val
    })
    |> ignore
    ({
      v_prepend_anchor.val = @bridge.object([
        ("scrollHeight", @bridge.get(v_list, "scrollHeight")),
        ("scrollTop", @bridge.get(v_list, "scrollTop")),
      ])
      v_prepend_anchor.val
    })
    |> ignore
    @bridge.call(v_btn, "click", []) |> ignore
    @bridge.missing
  })
  v_sync_transcript_scroll.val = @bridge.value((arg_0 : @bridge.V) => {
    let v_doc : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.get(@bridge.global("globalThis"), "document")
    })
    let v_session_id : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_center : @bridge.V = @bridge.method_if(v_doc, "querySelector", [
      @bridge.value("[data-testid=\"mooncode-center\"]"),
    ])
    v_session_id.val = @bridge.alternative(
      @bridge.get(@bridge.get(v_center, "dataset"), "sessionId"),
      () => @bridge.value(""),
    )
    let v_list : @bridge.V = @bridge.method_if(v_doc, "querySelector", [
      @bridge.value(".code-workbench .mooncode-transcript-list"),
    ])
    if @bridge.truth(@bridge.value(!@bridge.truth(v_list))) {
      return @bridge.missing
    }
    let v_session_changed : @bridge.V = @bridge.value(
      !@bridge.equal(v_session_id.val, v_active_session_id.val),
    )
    if @bridge.truth(v_session_changed) {
      ({
        v_active_session_id.val = v_session_id.val
        v_active_session_id.val
      })
      |> ignore
      ({
        v_pinned_to_bottom.val = @bridge.value(true)
        v_pinned_to_bottom.val
      })
      |> ignore
      ({
        v_user_scrolled_up.val = @bridge.value(false)
        v_user_scrolled_up.val
      })
      |> ignore
      ({
        v_prepend_anchor.val = @bridge.null_value
        v_prepend_anchor.val
      })
      |> ignore
      ({
        v_previous_scroll_top.val = @bridge.value(0)
        v_previous_scroll_top.val
      })
      |> ignore
      ({
        v_last_transcript_scroll_height.val = @bridge.value(0)
        v_last_transcript_scroll_height.val
      })
      |> ignore
      ({
        v_last_transcript_count.val = @bridge.value(0)
        v_last_transcript_count.val
      })
      |> ignore
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.get(@bridge.get(v_list, "dataset"), "mdScrollBound"),
          ),
        ),
      ) {
      @bridge.put(
        @bridge.get(v_list, "dataset"),
        "mdScrollBound",
        @bridge.value("true"),
      )
      |> ignore
      let v_mark_gesture : @bridge.V = @bridge.value(() => {
        ({
          v_last_user_scroll_gesture_at.val = @bridge.call(
            @bridge.global("Date"),
            "now",
            [],
          )
          v_last_user_scroll_gesture_at.val
        })
        |> ignore
        @bridge.missing
      })
      @bridge.call(v_list, "addEventListener", [
        @bridge.value("wheel"),
        v_mark_gesture,
        @bridge.object([("passive", @bridge.value(true))]),
      ])
      |> ignore
      @bridge.call(v_list, "addEventListener", [
        @bridge.value("touchstart"),
        v_mark_gesture,
        @bridge.object([("passive", @bridge.value(true))]),
      ])
      |> ignore
      @bridge.call(v_list, "addEventListener", [
        @bridge.value("pointerdown"),
        v_mark_gesture,
        @bridge.object([("passive", @bridge.value(true))]),
      ])
      |> ignore
      @bridge.call(v_list, "addEventListener", [
        @bridge.value("scroll"),
        @bridge.value(() => {
          let v_current_top : @bridge.V = @bridge.get(v_list, "scrollTop")
          let v_distance : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.get(v_list, "scrollHeight")) -
                @bridge.number(v_current_top),
              ),
            ) -
            @bridge.number(@bridge.get(v_list, "clientHeight")),
          )
          let v_near_bottom : @bridge.V = @bridge.value(
            @bridge.compare(v_distance, @bridge.value(96), "<="),
          )
          let v_scrolled_up : @bridge.V = @bridge.value(
            @bridge.compare(
              v_current_top,
              @bridge.value(
                @bridge.number(v_previous_scroll_top.val) -
                @bridge.number(@bridge.value(4)),
              ),
              "<",
            ),
          )
          let v_recent_user_gesture : @bridge.V = @bridge.value(
            @bridge.compare(
              @bridge.value(
                @bridge.number(@bridge.call(@bridge.global("Date"), "now", [])) -
                @bridge.number(v_last_user_scroll_gesture_at.val),
              ),
              @bridge.value(600),
              "<",
            ),
          )
          if @bridge.truth(v_near_bottom) {
            ({
              v_pinned_to_bottom.val = @bridge.value(true)
              v_pinned_to_bottom.val
            })
            |> ignore
            ({
              v_user_scrolled_up.val = @bridge.value(false)
              v_user_scrolled_up.val
            })
            |> ignore
          } else if @bridge.truth(
              @bridge.alternative(v_scrolled_up, () => v_recent_user_gesture),
            ) {
            ({
              v_pinned_to_bottom.val = @bridge.value(false)
              v_pinned_to_bottom.val
            })
            |> ignore
            ({
              v_user_scrolled_up.val = @bridge.value(true)
              v_user_scrolled_up.val
            })
            |> ignore
          }
          ({
            v_previous_scroll_top.val = v_current_top
            v_previous_scroll_top.val
          })
          |> ignore
          if @bridge.truth(
              @bridge.and_then(
                @bridge.and_then(v_user_scrolled_up.val, () => {
                  @bridge.value(
                    @bridge.compare(v_current_top, @bridge.value(140), "<="),
                  )
                }),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_list, "scrollHeight"),
                      @bridge.add(
                        @bridge.get(v_list, "clientHeight"),
                        @bridge.value(40),
                      ),
                      ">",
                    ),
                  )
                },
              ),
            ) {
            @bridge.invoke(v_trigger_progressive_load_earlier.val, [v_list])
            |> ignore
          }
          @bridge.missing
        }),
        @bridge.object([("passive", @bridge.value(true))]),
      ])
      |> ignore
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(
            !@bridge.equal(
              @bridge.value(@bridge.kind(@bridge.global("ResizeObserver"))),
              @bridge.value("undefined"),
            ),
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.call(v_observed_transcript_lists.val, "has", [v_list]),
              ),
            )
          },
        ),
      ) {
      @bridge.call(v_observed_transcript_lists.val, "add", [v_list]) |> ignore
      @bridge.call(
        @bridge.construct(@bridge.global("ResizeObserver"), [
          @bridge.value(() => {
            if @bridge.truth(
                @bridge.and_then(v_pinned_to_bottom.val, () => {
                  @bridge.value(!@bridge.truth(v_prepend_anchor.val))
                }),
              ) {
              @bridge.invoke(v_scroll_list_to_bottom.val, [v_list]) |> ignore
            }
            @bridge.missing
          }),
        ]),
        "observe",
        [v_list],
      )
      |> ignore
    }
    let v_restoring_prepend : @bridge.V = @bridge.invoke(
      @bridge.global("Boolean"),
      [v_prepend_anchor.val],
    )
    @bridge.invoke(v_animate_new_transcript_items.val, [
      v_list,
      v_session_id.val,
      v_restoring_prepend,
    ])
    |> ignore
    @bridge.invoke(v_observe_tail_element.val, [v_list]) |> ignore
    let v_count : @bridge.V = if @bridge.truth(@bridge.get(v_list, "children")) {
      @bridge.get(@bridge.get(v_list, "children"), "length")
    } else {
      @bridge.value(0)
    }
    if @bridge.truth(
        @bridge.and_then(v_prepend_anchor.val, () => {
          @bridge.value(
            !@bridge.equal(
              @bridge.get(v_list, "scrollHeight"),
              @bridge.get(v_prepend_anchor.val, "scrollHeight"),
            ),
          )
        }),
      ) {
      let v_delta : @bridge.V = @bridge.value(
        @bridge.number(@bridge.get(v_list, "scrollHeight")) -
        @bridge.number(@bridge.get(v_prepend_anchor.val, "scrollHeight")),
      )
      @bridge.put(
        v_list,
        "scrollTop",
        @bridge.add(@bridge.get(v_prepend_anchor.val, "scrollTop"), v_delta),
      )
      |> ignore
      ({
        v_last_transcript_scroll_height.val = @bridge.get(
          v_list, "scrollHeight",
        )
        v_last_transcript_scroll_height.val
      })
      |> ignore
      ({
        v_last_transcript_count.val = v_count
        v_last_transcript_count.val
      })
      |> ignore
      ({
        v_prepend_anchor.val = @bridge.null_value
        v_prepend_anchor.val
      })
      |> ignore
      return @bridge.missing
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(v_session_changed, () => {
            @bridge.value(!@bridge.equal(v_count, v_last_transcript_count.val))
          }),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_list, "scrollHeight"),
                v_last_transcript_scroll_height.val,
              ),
            )
          },
        ),
      ) {
      ({
        v_last_transcript_count.val = v_count
        v_last_transcript_count.val
      })
      |> ignore
      if @bridge.truth(
          @bridge.and_then(v_pinned_to_bottom.val, () => {
            @bridge.value(!@bridge.truth(v_prepend_anchor.val))
          }),
        ) {
        @bridge.invoke(v_pin_transcript_bottom_now_and_after_paint.val, [v_list])
        |> ignore
      } else {
        ({
          v_last_transcript_scroll_height.val = @bridge.get(
            v_list, "scrollHeight",
          )
          v_last_transcript_scroll_height.val
        })
        |> ignore
      }
    }
    @bridge.missing
  })
  v_bind_smooth_disclosures.val = @bridge.value((arg_0 : @bridge.V) => {
    let v_doc : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.get(@bridge.global("globalThis"), "document")
    })
    if @bridge.truth(
        @bridge.alternative(@bridge.invoke(v_prefers_reduced_motion.val, []), () => {
          @bridge.get(
            @bridge.get(@bridge.get(v_doc, "documentElement"), "dataset"),
            "mdDisclosureBound",
          )
        }),
      ) {
      return @bridge.missing
    }
    if @bridge.truth(
        @bridge.get(@bridge.get(v_doc, "documentElement"), "dataset"),
      ) {
      @bridge.put(
        @bridge.get(@bridge.get(v_doc, "documentElement"), "dataset"),
        "mdDisclosureBound",
        @bridge.value("true"),
      )
      |> ignore
    }
    @bridge.call(v_doc, "addEventListener", [
      @bridge.value("click"),
      @bridge.value((v_event : @bridge.V) => {
        let v_summary : @bridge.V = @bridge.method_if(
          @bridge.get(v_event, "target"),
          "closest",
          [
            @bridge.value(
              ".mooncode-thinking-card > summary, .mooncode-activity-disclosure > summary, .mooncode-evidence > summary",
            ),
          ],
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_summary))) {
          return @bridge.missing
        }
        let v_details : @bridge.V = @bridge.get(v_summary, "parentElement")
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(@bridge.value(!@bridge.truth(v_details)), () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_details, "tagName"),
                    @bridge.value("DETAILS"),
                  ),
                )
              }),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.value(
                      @bridge.kind(@bridge.get(v_details, "animate")),
                    ),
                    @bridge.value("function"),
                  ),
                )
              },
            ),
          ) {
          return @bridge.missing
        }
        @bridge.call(v_event, "preventDefault", []) |> ignore
        if @bridge.truth(@bridge.get(v_details, "_mdAnim")) {
          match
            @bridge.attempt(() => {
              @bridge.call(@bridge.get(v_details, "_mdAnim"), "cancel", [])
              |> ignore
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(_) => ()
          }
        }
        let v_start_height : @bridge.V = @bridge.get(v_details, "offsetHeight")
        let v_is_closing : @bridge.V = @bridge.get(v_details, "open")
        if @bridge.truth(v_is_closing) {
          let v_end_height : @bridge.V = @bridge.add(
            @bridge.get(v_summary, "offsetHeight"),
            @bridge.value(2),
          )
          @bridge.put(
            @bridge.get(v_details, "style"),
            "overflow",
            @bridge.value("hidden"),
          )
          |> ignore
          let v_anim : @bridge.V = @bridge.call(v_details, "animate", [
            @bridge.list([
              @bridge.object([
                (
                  "height",
                  @bridge.value("" + @bridge.text(v_start_height) + "px"),
                ),
              ]),
              @bridge.object([
                (
                  "height",
                  @bridge.value("" + @bridge.text(v_end_height) + "px"),
                ),
              ]),
            ]),
            @bridge.object([
              ("duration", @bridge.value(170)),
              ("easing", @bridge.value("cubic-bezier(.22, 1, .36, 1)")),
            ]),
          ])
          @bridge.put(v_details, "_mdAnim", v_anim) |> ignore
          @bridge.put(
            v_anim,
            "onfinish",
            @bridge.value(() => {
              @bridge.put(v_details, "open", @bridge.value(false)) |> ignore
              @bridge.put(
                @bridge.get(v_details, "style"),
                "overflow",
                @bridge.value(""),
              )
              |> ignore
              @bridge.put(v_details, "_mdAnim", @bridge.null_value) |> ignore
              @bridge.missing
            }),
          )
          |> ignore
          @bridge.put(
            v_anim,
            "oncancel",
            @bridge.value(() => {
              @bridge.put(
                @bridge.get(v_details, "style"),
                "overflow",
                @bridge.value(""),
              )
              |> ignore
              @bridge.put(v_details, "_mdAnim", @bridge.null_value) |> ignore
              @bridge.missing
            }),
          )
          |> ignore
        } else {
          @bridge.put(v_details, "open", @bridge.value(true)) |> ignore
          let v_end_height : @bridge.V = @bridge.get(v_details, "offsetHeight")
          @bridge.put(
            @bridge.get(v_details, "style"),
            "overflow",
            @bridge.value("hidden"),
          )
          |> ignore
          let v_anim : @bridge.V = @bridge.call(v_details, "animate", [
            @bridge.list([
              @bridge.object([
                (
                  "height",
                  @bridge.value("" + @bridge.text(v_start_height) + "px"),
                ),
              ]),
              @bridge.object([
                (
                  "height",
                  @bridge.value("" + @bridge.text(v_end_height) + "px"),
                ),
              ]),
            ]),
            @bridge.object([
              ("duration", @bridge.value(190)),
              ("easing", @bridge.value("cubic-bezier(.22, 1, .36, 1)")),
            ]),
          ])
          @bridge.put(v_details, "_mdAnim", v_anim) |> ignore
          @bridge.put(
            v_anim,
            "onfinish",
            @bridge.value(() => {
              @bridge.put(
                @bridge.get(v_details, "style"),
                "overflow",
                @bridge.value(""),
              )
              |> ignore
              @bridge.put(v_details, "_mdAnim", @bridge.null_value) |> ignore
              let v_list : @bridge.V = @bridge.call(v_details, "closest", [
                @bridge.value(".mooncode-transcript-list"),
              ])
              if @bridge.truth(
                  @bridge.and_then(v_list, () => v_pinned_to_bottom.val),
                ) {
                @bridge.invoke(v_scroll_list_to_bottom.val, [v_list]) |> ignore
              }
              @bridge.missing
            }),
          )
          |> ignore
          @bridge.put(
            v_anim,
            "oncancel",
            @bridge.value(() => {
              @bridge.put(
                @bridge.get(v_details, "style"),
                "overflow",
                @bridge.value(""),
              )
              |> ignore
              @bridge.put(v_details, "_mdAnim", @bridge.null_value) |> ignore
              @bridge.missing
            }),
          )
          |> ignore
        }
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.missing
  })
  v_sync_composer_auto_grow.val = @bridge.value((arg_0 : @bridge.V) => {
    let v_doc : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.get(@bridge.global("globalThis"), "document")
    })
    let v_input : @bridge.V = @bridge.method_if(v_doc, "querySelector", [
      @bridge.value(".code-workbench .mooncode-input"),
    ])
    if @bridge.truth(@bridge.value(!@bridge.truth(v_input))) {
      return @bridge.missing
    }
    let v_resize : @bridge.V = @bridge.value(() => {
      @bridge.put(
        @bridge.get(v_input, "style"),
        "height",
        @bridge.value("auto"),
      )
      |> ignore
      let v_next : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
        @bridge.value(40),
        @bridge.call(@bridge.global("Math"), "min", [
          @bridge.value(220),
          @bridge.alternative(@bridge.get(v_input, "scrollHeight"), () => {
            @bridge.value(40)
          }),
        ]),
      ])
      @bridge.put(
        @bridge.get(v_input, "style"),
        "height",
        @bridge.value("" + @bridge.text(v_next) + "px"),
      )
      |> ignore
      @bridge.missing
    })
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.get(@bridge.get(v_input, "dataset"), "mdGrowBound"),
          ),
        ),
      ) {
      @bridge.put(
        @bridge.get(v_input, "dataset"),
        "mdGrowBound",
        @bridge.value("true"),
      )
      |> ignore
      @bridge.call(v_input, "addEventListener", [
        @bridge.value("input"),
        v_resize,
      ])
      |> ignore
      @bridge.call(v_input, "addEventListener", [
        @bridge.value("keydown"),
        @bridge.value((v_e : @bridge.V) => {
          if @bridge.truth(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_e, "key"),
                      @bridge.value("Enter"),
                    ),
                  ),
                  () => {
                    @bridge.value(!@bridge.truth(@bridge.get(v_e, "shiftKey")))
                  },
                ),
                () => {
                  @bridge.value(!@bridge.truth(@bridge.get(v_e, "isComposing")))
                },
              ),
            ) {
            ({
              v_pinned_to_bottom.val = @bridge.value(true)
              v_pinned_to_bottom.val
            })
            |> ignore
          }
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.invoke(v_resize, []) |> ignore
    } else if @bridge.truth(
        @bridge.value(
          @bridge.equal(@bridge.get(v_input, "value"), @bridge.value("")),
        ),
      ) {
      @bridge.put(
        @bridge.get(v_input, "style"),
        "height",
        @bridge.value("40px"),
      )
      |> ignore
    }
    @bridge.missing
  })
  v_is_embedded_in_host.val = @bridge.value((arg_0 : @bridge.V) => {
    let v_win : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.get(@bridge.global("globalThis"), "window")
    })
    match
      @bridge.attempt(() => {
        return Some(
          @bridge.invoke(@bridge.global("Boolean"), [
            @bridge.and_then(v_win, () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_win, "self"),
                  @bridge.get(v_win, "top"),
                ),
              )
            }),
          ]),
        )
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => return @bridge.value(true)
    }
    @bridge.missing
  })
  v_prefers_reduced_motion.val = @bridge.value((arg_0 : @bridge.V) => {
    let v_win : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.get(@bridge.global("globalThis"), "window")
    })
    match
      @bridge.attempt(() => {
        return Some(
          @bridge.invoke(@bridge.global("Boolean"), [
            @bridge.get(
              @bridge.method_if(v_win, "matchMedia", [
                @bridge.value("(prefers-reduced-motion: reduce)"),
              ]),
              "matches",
            ),
          ]),
        )
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => return @bridge.value(false)
    }
    @bridge.missing
  })
  v_sync_mode_indicator.val = @bridge.value((arg_0 : @bridge.V) => {
    let v_doc : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.get(@bridge.global("globalThis"), "document")
    })
    let v_toggle : @bridge.V = @bridge.method_if(v_doc, "querySelector", [
      @bridge.value(".title-bar .workspace-mode-toggle"),
    ])
    if @bridge.truth(@bridge.value(!@bridge.truth(v_toggle))) {
      return @bridge.value(false)
    }
    let v_active : @bridge.V = @bridge.call(v_toggle, "querySelector", [
      @bridge.value(".mode-button.active"),
    ])
    if @bridge.truth(@bridge.value(!@bridge.truth(v_active))) {
      return @bridge.value(false)
    }
    let mut v_indicator : @bridge.V = @bridge.call(v_toggle, "querySelector", [
      @bridge.value(".md-mode-indicator"),
    ])
    if @bridge.truth(@bridge.value(!@bridge.truth(v_indicator))) {
      ({
        v_indicator = @bridge.call(v_doc, "createElement", [
          @bridge.value("span"),
        ])
        v_indicator
      })
      |> ignore
      @bridge.put(v_indicator, "className", @bridge.value("md-mode-indicator"))
      |> ignore
      @bridge.call(v_indicator, "setAttribute", [
        @bridge.value("aria-hidden"),
        @bridge.value("true"),
      ])
      |> ignore
      @bridge.call(v_toggle, "prepend", [v_indicator]) |> ignore
    }
    let v_host_box : @bridge.V = @bridge.call(
      v_toggle,
      "getBoundingClientRect",
      [],
    )
    let v_btn_box : @bridge.V = @bridge.call(
      v_active,
      "getBoundingClientRect",
      [],
    )
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.get(v_btn_box, "width"),
            @bridge.value(0),
            "<=",
          ),
        ),
      ) {
      return @bridge.value(false)
    }
    let v_x : @bridge.V = @bridge.add(
      @bridge.value(
        @bridge.number(@bridge.get(v_btn_box, "left")) -
        @bridge.number(@bridge.get(v_host_box, "left")),
      ),
      @bridge.alternative(@bridge.get(v_toggle, "scrollLeft"), () => {
        @bridge.value(0)
      }),
    )
    @bridge.put(
      @bridge.get(v_indicator, "style"),
      "width",
      @bridge.value("" + @bridge.text(@bridge.get(v_btn_box, "width")) + "px"),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_indicator, "style"),
      "transform",
      @bridge.value("translateX(" + @bridge.text(v_x) + "px)"),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_indicator, "style"),
      "opacity",
      @bridge.value("1"),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_toggle, "dataset"),
      "indicatorReady",
      @bridge.value("true"),
    )
    |> ignore
    return @bridge.value(true)
  })
  v_pulse_destination_entrance.val = @bridge.value((arg_0 : @bridge.V) => {
    let v_doc : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.get(@bridge.global("globalThis"), "document")
    })
    if @bridge.truth(@bridge.invoke(v_prefers_reduced_motion.val, [])) {
      return @bridge.missing
    }
    let v_surface : @bridge.V = @bridge.method_if(v_doc, "querySelector", [
      @bridge.value(
        ".file-desk-main, .wiki-workspace, .mooncode-pane, .flow-workspace",
      ),
    ])
    if @bridge.truth(@bridge.value(!@bridge.truth(v_surface))) {
      return @bridge.missing
    }
    let v_key : @bridge.V = @bridge.get(v_surface, "className")
    if @bridge.truth(
        @bridge.value(@bridge.equal(v_key, v_last_surface_key.val)),
      ) {
      return @bridge.missing
    }
    ({
      v_last_surface_key.val = v_key
      v_last_surface_key.val
    })
    |> ignore
    @bridge.put(
      @bridge.get(v_surface, "dataset"),
      "mdEntering",
      @bridge.value("true"),
    )
    |> ignore
    @bridge.invoke(@bridge.global("setTimeout"), [
      @bridge.value(() => {
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(@bridge.get(v_surface, "dataset"), "mdEntering"),
                @bridge.value("true"),
              ),
            ),
          ) {
          @bridge.remove(@bridge.get(v_surface, "dataset"), "mdEntering")
          |> ignore
        }
        @bridge.missing
      }),
      @bridge.value(260),
    ])
    |> ignore
    @bridge.missing
  })
  v_sync_wiki_chat_scroll.val = @bridge.value((arg_0 : @bridge.V) => {
    let v_doc : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.get(@bridge.global("globalThis"), "document")
    })
    let v_thread : @bridge.V = @bridge.method_if(v_doc, "querySelector", [
      @bridge.value("[data-testid=\"wiki-chat-thread\"]"),
    ])
    if @bridge.truth(@bridge.value(!@bridge.truth(v_thread))) {
      return @bridge.missing
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.get(@bridge.get(v_thread, "dataset"), "mdWikiScrollBound"),
          ),
        ),
      ) {
      @bridge.put(
        @bridge.get(v_thread, "dataset"),
        "mdWikiScrollBound",
        @bridge.value("true"),
      )
      |> ignore
      let v_mark_gesture : @bridge.V = @bridge.value(() => {
        ({
          v_wiki_last_user_gesture_at.val = @bridge.call(
            @bridge.global("Date"),
            "now",
            [],
          )
          v_wiki_last_user_gesture_at.val
        })
        |> ignore
        @bridge.missing
      })
      @bridge.call(v_thread, "addEventListener", [
        @bridge.value("wheel"),
        v_mark_gesture,
        @bridge.object([("passive", @bridge.value(true))]),
      ])
      |> ignore
      @bridge.call(v_thread, "addEventListener", [
        @bridge.value("touchstart"),
        v_mark_gesture,
        @bridge.object([("passive", @bridge.value(true))]),
      ])
      |> ignore
      @bridge.call(v_thread, "addEventListener", [
        @bridge.value("pointerdown"),
        v_mark_gesture,
        @bridge.object([("passive", @bridge.value(true))]),
      ])
      |> ignore
      @bridge.call(v_thread, "addEventListener", [
        @bridge.value("scroll"),
        @bridge.value(() => {
          let v_current_top : @bridge.V = @bridge.get(v_thread, "scrollTop")
          let v_distance : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.get(v_thread, "scrollHeight")) -
                @bridge.number(v_current_top),
              ),
            ) -
            @bridge.number(@bridge.get(v_thread, "clientHeight")),
          )
          let v_near_bottom : @bridge.V = @bridge.value(
            @bridge.compare(v_distance, @bridge.value(84), "<="),
          )
          let v_scrolled_up : @bridge.V = @bridge.value(
            @bridge.compare(
              v_current_top,
              @bridge.value(
                @bridge.number(v_wiki_previous_scroll_top.val) -
                @bridge.number(@bridge.value(4)),
              ),
              "<",
            ),
          )
          let v_recent_gesture : @bridge.V = @bridge.value(
            @bridge.compare(
              @bridge.value(
                @bridge.number(@bridge.call(@bridge.global("Date"), "now", [])) -
                @bridge.number(v_wiki_last_user_gesture_at.val),
              ),
              @bridge.value(600),
              "<",
            ),
          )
          if @bridge.truth(v_near_bottom) {
            ({
              v_wiki_pinned_to_bottom.val = @bridge.value(true)
              v_wiki_pinned_to_bottom.val
            })
            |> ignore
          } else if @bridge.truth(
              @bridge.alternative(v_scrolled_up, () => v_recent_gesture),
            ) {
            ({
              v_wiki_pinned_to_bottom.val = @bridge.value(false)
              v_wiki_pinned_to_bottom.val
            })
            |> ignore
          }
          ({
            v_wiki_previous_scroll_top.val = v_current_top
            v_wiki_previous_scroll_top.val
          })
          |> ignore
          @bridge.missing
        }),
        @bridge.object([("passive", @bridge.value(true))]),
      ])
      |> ignore
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.get(v_thread, "scrollHeight"),
            v_wiki_last_scroll_height.val,
          ),
        ),
      ) {
      ({
        v_wiki_last_scroll_height.val = @bridge.get(v_thread, "scrollHeight")
        v_wiki_last_scroll_height.val
      })
      |> ignore
      if @bridge.truth(v_wiki_pinned_to_bottom.val) {
        @bridge.put(
          v_thread,
          "scrollTop",
          @bridge.get(v_thread, "scrollHeight"),
        )
        |> ignore
        ({
          v_wiki_previous_scroll_top.val = @bridge.get(v_thread, "scrollTop")
          v_wiki_previous_scroll_top.val
        })
        |> ignore
        @bridge.invoke(@bridge.global("requestAnimationFrame"), [
          @bridge.value(() => {
            if @bridge.truth(
                @bridge.and_then(v_wiki_pinned_to_bottom.val, () => {
                  @bridge.get(v_thread, "isConnected")
                }),
              ) {
              @bridge.put(
                v_thread,
                "scrollTop",
                @bridge.get(v_thread, "scrollHeight"),
              )
              |> ignore
              ({
                v_wiki_previous_scroll_top.val = @bridge.get(
                  v_thread, "scrollTop",
                )
                v_wiki_previous_scroll_top.val
              })
              |> ignore
            }
            @bridge.missing
          }),
        ])
        |> ignore
      }
    }
    @bridge.missing
  })
  v_enhance.val = @bridge.value(() => {
    ({
      v_scheduled.val = @bridge.value(false)
      v_scheduled.val
    })
    |> ignore
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.value(@bridge.kind(@bridge.global("document"))),
            @bridge.value("undefined"),
          ),
        ),
      ) {
      return @bridge.missing
    }
    if @bridge.truth(@bridge.invoke(v_is_embedded_in_host.val, [])) {
      @bridge.put(
        @bridge.get(
          @bridge.get(@bridge.global("document"), "documentElement"),
          "dataset",
        ),
        "embedded",
        @bridge.value("moonproj"),
      )
      |> ignore
    }
    @bridge.invoke(v_sync_mode_indicator.val, [@bridge.global("document")])
    |> ignore
    @bridge.invoke(v_pulse_destination_entrance.val, [
      @bridge.global("document"),
    ])
    |> ignore
    @bridge.invoke(v_sync_transcript_scroll.val, [@bridge.global("document")])
    |> ignore
    @bridge.invoke(v_sync_wiki_chat_scroll.val, [@bridge.global("document")])
    |> ignore
    @bridge.invoke(v_sync_composer_auto_grow.val, [@bridge.global("document")])
    |> ignore
    @bridge.invoke(v_bind_smooth_disclosures.val, [@bridge.global("document")])
    |> ignore
    @bridge.missing
  })
  v_schedule.val = @bridge.value(() => {
    if @bridge.truth(v_scheduled.val) {
      return @bridge.missing
    }
    ({
      v_scheduled.val = @bridge.value(true)
      v_scheduled.val
    })
    |> ignore
    @bridge.invoke(@bridge.global("requestAnimationFrame"), [v_enhance.val])
    |> ignore
    @bridge.missing
  })
  v_install_workspace_motion.val = @bridge.value(() => {
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.value(@bridge.kind(@bridge.global("document"))),
            @bridge.value("undefined"),
          ),
        ),
      ) {
      return @bridge.missing
    }
    if @bridge.truth(@bridge.invoke(v_is_embedded_in_host.val, [])) {
      @bridge.put(
        @bridge.get(
          @bridge.get(@bridge.global("document"), "documentElement"),
          "dataset",
        ),
        "embedded",
        @bridge.value("moonproj"),
      )
      |> ignore
    }
    @bridge.invoke(v_schedule.val, []) |> ignore
    let v_root : @bridge.V = @bridge.alternative(
      @bridge.call(@bridge.global("document"), "getElementById", [
        @bridge.value("app"),
      ]),
      () => @bridge.get(@bridge.global("document"), "body"),
    )
    if @bridge.truth(
        @bridge.and_then(v_root, () => {
          @bridge.value(
            !@bridge.equal(
              @bridge.value(@bridge.kind(@bridge.global("MutationObserver"))),
              @bridge.value("undefined"),
            ),
          )
        }),
      ) {
      @bridge.call(
        @bridge.construct(@bridge.global("MutationObserver"), [v_schedule.val]),
        "observe",
        [
          v_root,
          @bridge.object([
            ("childList", @bridge.value(true)),
            ("subtree", @bridge.value(true)),
            ("characterData", @bridge.value(true)),
            ("attributes", @bridge.value(true)),
            (
              "attributeFilter",
              @bridge.list([
                @bridge.value("class"),
                @bridge.value("aria-pressed"),
                @bridge.value("aria-selected"),
                @bridge.value("data-session-id"),
              ]),
            ),
          ]),
        ],
      )
      |> ignore
    }
    @bridge.call(@bridge.global("document"), "addEventListener", [
      @bridge.value("click"),
      @bridge.value((v_event : @bridge.V) => {
        let v_load_earlier : @bridge.V = @bridge.method_if(
          @bridge.get(v_event, "target"),
          "closest",
          [@bridge.value("[data-testid=\"mooncode-load-earlier\"]")],
        )
        if @bridge.truth(v_load_earlier) {
          let v_list : @bridge.V = @bridge.call(v_load_earlier, "closest", [
            @bridge.value(".mooncode-transcript-list"),
          ])
          if @bridge.truth(
              @bridge.and_then(v_list, () => {
                @bridge.value(!@bridge.truth(v_prepend_anchor.val))
              }),
            ) {
            ({
              v_prepend_anchor.val = @bridge.object([
                ("scrollHeight", @bridge.get(v_list, "scrollHeight")),
                ("scrollTop", @bridge.get(v_list, "scrollTop")),
              ])
              v_prepend_anchor.val
            })
            |> ignore
          }
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.method_if(@bridge.get(v_event, "target"), "closest", [
              @bridge.value("[data-testid=\"mooncode-send\"]"),
            ]),
          ) {
          ({
            v_pinned_to_bottom.val = @bridge.value(true)
            v_pinned_to_bottom.val
          })
          |> ignore
          ({
            v_user_scrolled_up.val = @bridge.value(false)
            v_user_scrolled_up.val
          })
          |> ignore
          ({
            v_prepend_anchor.val = @bridge.null_value
            v_prepend_anchor.val
          })
          |> ignore
        }
        if @bridge.truth(
            @bridge.method_if(@bridge.get(v_event, "target"), "closest", [
              @bridge.value(".wiki-chat-composer button[type=\"submit\"]"),
            ]),
          ) {
          ({
            v_wiki_pinned_to_bottom.val = @bridge.value(true)
            v_wiki_pinned_to_bottom.val
          })
          |> ignore
        }
        let v_moongate_link : @bridge.V = @bridge.method_if(
          @bridge.get(v_event, "target"),
          "closest",
          [@bridge.value("[data-testid=\"moonclaw-open-moongate\"]")],
        )
        if @bridge.truth(
            @bridge.and_then(v_moongate_link, () => {
              @bridge.get(v_moongate_link, "href")
            }),
          ) {
          if @bridge.truth(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.invoke(v_is_embedded_in_host.val, []),
                  () => @bridge.get(@bridge.global("window"), "parent"),
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(@bridge.global("window"), "parent"),
                      @bridge.global("window"),
                    ),
                  )
                },
              ),
            ) {
            @bridge.call(v_event, "preventDefault", []) |> ignore
            @bridge.call(
              @bridge.get(@bridge.global("window"), "parent"),
              "postMessage",
              [
                @bridge.object([
                  ("type", @bridge.value("moonsuite:open-url")),
                  ("url", @bridge.get(v_moongate_link, "href")),
                ]),
                @bridge.value("*"),
              ],
            )
            |> ignore
          }
          return @bridge.missing
        }
        let v_anchor : @bridge.V = @bridge.method_if(
          @bridge.get(v_event, "target"),
          "closest",
          [@bridge.value("a[href]")],
        )
        if @bridge.truth(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.and_then(v_anchor, () => @bridge.get(v_anchor, "href")),
                  () => @bridge.invoke(v_is_embedded_in_host.val, []),
                ),
                () => @bridge.get(@bridge.global("window"), "parent"),
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(@bridge.global("window"), "parent"),
                    @bridge.global("window"),
                  ),
                )
              },
            ),
          ) {
          if @bridge.truth(
              @bridge.call(
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("^http:\\/\\/127\\.0\\.0\\.1:4173\\b"),
                  @bridge.value(""),
                ]),
                "test",
                [@bridge.get(v_anchor, "href")],
              ),
            ) {
            @bridge.call(v_event, "preventDefault", []) |> ignore
            @bridge.call(
              @bridge.get(@bridge.global("window"), "parent"),
              "postMessage",
              [
                @bridge.object([
                  ("type", @bridge.value("moonsuite:navigate")),
                  ("url", @bridge.get(v_anchor, "href")),
                ]),
                @bridge.value("*"),
              ],
            )
            |> ignore
          }
        }
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(@bridge.global("window"), "addEventListener", [
      @bridge.value("resize"),
      v_schedule.val,
    ])
    |> ignore
    @bridge.missing
  })
  v_scheduled.val = @bridge.value(false)
  v_last_surface_key.val = @bridge.value("")
  v_pinned_to_bottom.val = @bridge.value(true)
  v_active_session_id.val = @bridge.value("")
  v_last_transcript_scroll_height.val = @bridge.value(0)
  v_last_transcript_count.val = @bridge.value(0)
  v_prepend_anchor.val = @bridge.null_value
  v_user_scrolled_up.val = @bridge.value(false)
  v_load_earlier_cooldown_until.val = @bridge.value(0)
  v_last_observed_tail.val = @bridge.null_value
  v_tail_resize_observer.val = @bridge.null_value
  v_previous_scroll_top.val = @bridge.value(0)
  v_last_user_scroll_gesture_at.val = @bridge.value(0)
  v_seen_transcript_keys.val = @bridge.construct(@bridge.global("Map"), [])
  v_observed_transcript_lists.val = @bridge.construct(
    @bridge.global("WeakSet"),
    [],
  )
  v_wiki_pinned_to_bottom.val = @bridge.value(true)
  v_wiki_previous_scroll_top.val = @bridge.value(0)
  v_wiki_last_scroll_height.val = @bridge.value(0)
  v_wiki_last_user_gesture_at.val = @bridge.value(0)
  @bridge.object([
    ("isEmbeddedInHost", v_is_embedded_in_host.val),
    ("syncModeIndicator", v_sync_mode_indicator.val),
    ("installWorkspaceMotion", v_install_workspace_motion.val),
  ])
}
