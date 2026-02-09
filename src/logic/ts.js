define("src/project.js", function (require, module, exports) {
    window.__require = function e(t, n, i) {
        function o(c, s) {
            if (!n[c]) {
                if (!t[c]) {
                    var r = c.split("/");
                    if (r = r[r.length - 1], !t[r]) {
                        var d = "function" == typeof __require && __require;
                        if (!s && d) return d(r, !0);
                        if (a) return a(r, !0);
                        throw new Error("Cannot find module '" + c + "'")
                    }
                }
                var u = n[c] = {
                    exports: {}
                };
                t[c][0].call(u.exports, function (e) {
                    return o(t[c][1][e] || e)
                }, u, u.exports, e, t, n, i)
            }
            return n[c].exports
        }
        for (var a = "function" == typeof __require && __require, c = 0; c < i.length; c++) o(i[c]);
        return o
    }({
        Alert: [function (e, t, n) {
            "use strict";
            cc._RF.push(t, "8f15dEhRlRNGYad5nagrPHw", "Alert"), cc.Class({
                extends: cc.Component,
                properties: {},
                start: function () {
                    this.node.zIndex = 99999
                },
                show: function (e, t) {
                    cc.find("window/message", this.node).getComponent(cc.Label).string = e, t ? (this.confirmCallback = t, cc.find("window/confirm", this.node).active = !0) : cc.find("window/confirm", this.node).active = !1, this.node.active = !0
                },
                close: function () {
                    console.log("\u70b9\u51fb\u4e86\u5173\u95ed"), this._destroy()
                },
                confirm: function () {
                    console.log("\u70b9\u51fb\u4e86\u786e\u8ba4"), this.confirmCallback()
                },
                _destroy: function () {
                    this.node.destroy()
                }
            }), cc._RF.pop()
        }, {}],
        bingqi: [function (e, t, n) {
            "use strict";
            cc._RF.push(t, "bc82by5I9pP+pWZVeR+3Z60", "bingqi"), cc.Class({
                extends: cc.Component,
                properties: {
                    sendSpeed: 10,
                    _isFly: !1,
                    kuwuPrefab: cc.Prefab,
                    fbPrefab: cc.Prefab
                },
                onLoad: function () {
                    this.kuwuPool = new cc.NodePool;
                    for (var e = 0; e < 10; ++e) this.kuwuPool.put(cc.instantiate(this.kuwuPrefab));
                    this.fbPool = new cc.NodePool;
                    for (e = 0; e < 8; ++e) this.fbPool.put(cc.instantiate(this.fbPrefab))
                },
                spawnNewBQ: function () {
                    var e = this.createKuwu();
                    e.anchorY = 1.3;
                    window.isHairScreen() ? e.setPosition(0, -180) : e.setPosition(0, -280), e.zIndex = 0, this.node.addChild(e), this.activeBQ = e
                },
                kuwuFly: function () {
                    var e = this,
                        t = cc.find("Canvas/background").getComponent("player");
                    t.removeTouchAction();
                    var n = cc.find("Canvas/pilePanel"),
                        i = n.position.sub(this.activeBQ.position).mag() / (1e3 * this.sendSpeed);
                    this.activeBQ.runAction(cc.sequence(cc.moveTo(i, n.position), cc.callFunc(function (i) {
                        n.getComponent("pile_panel").fightKuwu(i) && (cc.find("Canvas/kuwuPanel").getComponent("kuwu_num").useKuwu(), e.spawnNewBQ(), t.setTouchAction())
                    }, this.activeBQ)))
                },
                fbFly: function () {
                    var e = this,
                        t = cc.find("Canvas/background").getComponent("player");
                    t.removeTouchAction();
                    var n = cc.find("Canvas/pilePanel"),
                        i = (n.y - this.activeBQ.y + 100) / (1e3 * this.sendSpeed);
                    this.activeBQ.runAction(cc.sequence(cc.moveTo(i, cc.v2(0, n.y)), cc.callFunc(function (i) {
                        n.getComponent("pile_panel").fightFeibiao(i) && (cc.find("Canvas/kuwuPanel").getComponent("kuwu_num").useKuwu(), e.spawnNewBQ(), t.setTouchAction())
                    }, this.activeBQ)))
                },
                fbFallDownAnimation: function (e) {
                    this.activeBQ.y -= 50, this.activeBQ.anchorY = .8, this.activeBQ.runAction(cc.sequence(cc.rotateBy(.2, 120), cc.rotateBy(.2, 120), cc.rotateBy(.2, 120))), this.activeBQ.runAction(cc.sequence(cc.moveBy(.8, cc.v2(0, -cc.winSize.height)), cc.callFunc(function () {
                        e()
                    })))
                },
                fbFlyOverScreen: function (e) {},
                kuwuFalldownAnimation: function (e) {
                    this.activeBQ.y -= 50, this.activeBQ.anchorY = .8, this.activeBQ.runAction(cc.sequence(cc.rotateBy(.2, 120), cc.rotateBy(.2, 120), cc.rotateBy(.2, 120))), this.activeBQ.runAction(cc.sequence(cc.moveBy(.8, cc.v2(0, -cc.winSize.height)), cc.callFunc(function () {
                        e()
                    })))
                },
                removeActiveBQ: function (e) {
                    "kw" == e ? this.kuwuPool.put(this.activeBQ) : "fb" == e ? this.fbPool.put(this.activeBQ) : this.activeBQ.destory()
                },
                createKuwu: function () {
                    return this.kuwuPool.size() > 0 ? this.kuwuPool.get() : cc.instantiate(this.kuwuPrefab)
                },
                createFb: function () {
                    return this.fbPool.size() > 0 ? this.fbPool.get() : cc.instantiate(this.fbPrefab)
                }
            }), cc._RF.pop()
        }, {}],
        break_animate: [function (e, t, n) {
            "use strict";
            cc._RF.push(t, "8d8e9LZjYJBaaXJG8xB3pZy", "break_animate"), cc.Class({
                extends: cc.Component,
                properties: {
                    initCount: 6,
                    pilePiecePrefab: cc.Prefab
                },
                onLoad: function () {
                    this.pilePiecePool = new cc.NodePool;
                    for (var e = 0; e < this.initCount; ++e) {
                        var t = cc.instantiate(this.pilePiecePrefab);
                        this.pilePiecePool.put(t)
                    }
                },
                playPileBreakAction: function (e) {
                    for (var t = this, n = 0; n < this.initCount; ++n) {
                        var i = "",
                            o = 0,
                            a = 0,
                            c = 0;
                        n < 1 ? (i = "broken/pile_120", o = -10, a = .3, c = 0) : n < 3 ? (i = "broken/pile_60", o = 30 + 60 * n, a = 0, c = 0) : n < 6 && (i = "broken/pile_30", o = 50 + -35 * (n - 3), a = 1, c = 1), this.createPilePiece(i, o, a, c)
                    }
                    for (var s = cc.find("Canvas/pilePanel/pileKuwuPanel").children, r = s.length - 1; r >= 0; r--) {
                        var d = s[r];
                        d.parent = this.node, d.y = 230 + Math.ceil(20 * Math.random() * r)
                    }
                    for (var u = function (n) {
                            var i = t.node.children[n];
                            i.anchorX = Math.random();
                            i.anchorY = Math.random();
                             h = n % 2 == 0 ? Math.random() * cc.winSize.width / 2 : -Math.random() * cc.winSize.width / 2, p = 240 * Math.random() - 120, i.runAction(cc.jumpTo(1.6, cc.v2(h, 1.2 * -cc.winSize.height), 1e3, 1)), i.runAction(cc.sequence(cc.rotateBy(1.6, p), cc.callFunc(function () {
                                t.pilePiecePool.put(i), t.node.children.length > 0 || e()
                            })))
                        }, l = this.node.children.length - 1; l >= 0; l--) {
                        var h, p;
                        u(l)
                    }
                },
                playCroBreakAction: function (e) {
                    for (var t = this, n = 0; n < 3; ++n) {
                        var i = "";
                        i = 0 == n ? "broken/cro_1" : 1 == n ? "broken/cro_2" : "broken/cro_3", this.createPilePiece(i, 0, 0, 0)
                    }
                    for (var o = cc.find("Canvas/pilePanel/pileKuwuPanel").children, a = o.length - 1; a >= 0; a--) {
                        var c = o[a];
                        c.parent = this.node, c.y = 230 + Math.ceil(20 * Math.random() * a)
                    }
                    for (var s = function (n) {
                            var i = t.node.children[n];
                            i.anchorX = Math.random(), i.anchorY = Math.random(), d = n % 2 == 0 ? Math.random() * cc.winSize.width / 2 : -Math.random() * cc.winSize.width / 2, u = 240 * Math.random() - 120, i.runAction(cc.jumpTo(1.6, cc.v2(d, 1.2 * -cc.winSize.height), 1e3, 1)), i.runAction(cc.sequence(cc.rotateBy(1.6, u), cc.callFunc(function () {
                                t.pilePiecePool.put(i), t.node.children.length > 0 || e()
                            })))
                        }, r = this.node.children.length - 1; r >= 0; r--) {
                        var d, u;
                        s(r)
                    }
                },
                createPilePiece: function (e, t, n, i) {
                    var o = null;
                    o = this.pilePiecePool.size() > 0 ? this.pilePiecePool.get() : cc.instantiate(this.pilePiecePrefab), cc.loader.loadRes(e, cc.SpriteFrame, function (e, t) {
                        o.getComponent(cc.Sprite).spriteFrame = t
                    }), o.scaleX = .78, o.scaleY = .78, o.rotation = t, o.anchorX = n, o.anchorY = i, o.y = 240, o.parent = this.node
                },
                start: function () {}
            }), cc._RF.pop()
        }, {}],
        common: [function (e, t, n) {
            "use strict";
            cc._RF.push(t, "9ae776YfihCrr04saL+NkRX", "common"), cc.Class({
                extends: cc.Component,
                properties: {},
                start: function () {}
            }), cc._RF.pop()
        }, {}],
        config: [function (e, t, n) {
            "use strict";
            cc._RF.push(t, "9f0e7+IEkhDeapfL/3eKnbH", "config"), window.firstEnter = !0, window.shareTime = 0, window.sound = !0, window.kuwuAngle = 10, window.fruitAngle = 15, window.baoxiangAngle = 15, window.fbAngle = 30, window.hitScores = {
                normal: 1,
                notEasy: 2
            }, window.initKuwuNum = 8, window.initFBNum = 6, window.backupServer = "https://game.hawkeye.fun/fly-kuwu", window.resetGame = !0, window.player = {
                uid: 0,
                token: "",
                max_score: 0,
                can_share_to_live: "off",
                openid: "",
                avatar: "",
                ad: "adunit-efbec8f5b24ef48b",
                delay: 1,
                draw: !0
            }, window.router = {
                getShareMessage: "/share/message",
                updateScore: "/user/score",
                saveUserInfo: "/user/save",
                showWorldRank: "/world/rank",
                getTasks: "/user/tasks",
                overGame: "/game/over",
                getTaskAward: "/user/task/get",
                rebirth: "/user/rebirth",
                openBox: "/game/open.box",
                getKhSp: "/game/khsp"
            }, window.isHairScreen = function () {
                var e = cc.view.getFrameSize();
                return Math.abs(e.width / e.height - 1125 / 2436) < .01
            }, window.Alert = function (e, t) {
                cc.find("Canvas/Alert") ? cc.find("Canvas/Alert").getComponent("Alert").show(e, t) : cc.loader.loadRes("prefab/Alert", function (n, i) {
                    if (n) cc.log(n);
                    else {
                        var o = cc.instantiate(i);
                        cc.find("Canvas").addChild(o), o.getComponent("Alert").show(e, t)
                    }
                })
            }, window.showWxAd = function () {
                var e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
                    t = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
                if (window.wx)
                    if (e || !window.bannerAd) {
                        window.bannerAd && window.bannerAd.destroy(), window.bannerAd = wx.createBannerAd({
                            adUnitId: "adunit-3d547de83064182c",
                            style: {
                                left: 0,
                                top: 0,
                                width: 300
                            }
                        });
                        var n = wx.getSystemInfoSync(),
                            i = n.screenWidth / 2,
                            o = n.screenHeight;
                        window.bannerAd.onResize(function () {
                            window.bannerAd.style.left = i - window.bannerAd.style.realWidth / 2 + .1, window.bannerAd.style.top = o - window.bannerAd.style.realHeight + .1
                        }), t ? window.bannerAd.show() : window.bannerAd.hide(), window.bannerAd.onError(function (e) {
                            console.log(e)
                        }), window.bannerAd.onLoad(function () {
                            console.log("banner \u5e7f\u544a\u52a0\u8f7d\u6210\u529f")
                        })
                    } else window.bannerAd.show()
            }, cc._RF.pop()
        }, {}],
        game_over: [function (e, t, n) {
            "use strict";
            cc._RF.push(t, "0b460SCg05Ji61q6jRvOLCd", "game_over"), cc.Class({
                extends: cc.Component,
                properties: {},
                overGame: function () {
                    this.node.active = !0, window.isHairScreen() ? this.node.y = -250 : this.node.y = -100, "on" == window.player.can_share_to_live && (cc.find("share", this.node).active = !0), window.player.ad && (cc.find("watchAd", this.node).active = !0);
                    var e = 15,
                        t = cc.find("second", this.node).getComponent(cc.Label);
                    t.string = e;
                    var n = this;
                    this.gameOverInterval = setInterval(function () {
                        e--, t.string = e, 0 == e && (clearInterval(n.gameOverInterval), n.showResult())
                    }, 1e3), this.scheduleOnce(function () {
                        window.showWxAd(!1, !0), this.node.y = 0
                    }, window.player.delay)
                },
                gameShare: function () {
                    var e = this,
                        t = new XMLHttpRequest;
                    t.onreadystatechange = function () {
                        if (4 == t.readyState && t.status >= 200 && t.status < 400) {
                            var n = JSON.parse(t.responseText);
                            0 == n.code ? (resetGame = !1, e._continuePlay()) : Alert(n.msg)
                        }
                    }, t.open("POST", backupServer + router.rebirth, !0), t.timeout = 3e3, t.setRequestHeader("Content-Type", "application/json"), t.send(JSON.stringify({
                        openid: window.player.openid
                    }))
                },
                _continuePlay: function () {
                    cc.find("Canvas/goHome").active = !1, window.bannerAd && window.bannerAd.hide(), this._clearGameInterVal(), cc.find("Canvas/mask").active = !1, cc.find("Canvas/gameOver").active = !1, cc.find("Canvas/background").getComponent("player").setTouchAction(), cc.find("Canvas").getComponent("bingqi").spawnNewBQ()
                },
                watchAd: function () {
                    var e = this,
                        t = this;
                    this._clearGameInterVal();
                    var n = wx.createRewardedVideoAd({
                        adUnitId: window.player.ad
                    });
                    n.show().catch(function (e) {
                        n.load().then(function () {
                            return n.show()
                        })
                    }), n.onError(function (e) {
                        Alert("\u54ce\u5440\uff0c\u5e7f\u544a\u90fd\u83b7\u53d6\u5931\u8d25\u4e86!")
                    }), n.onClose(function (n) {
                        n && n.isEnded || void 0 === n ? (console.log("\u6b63\u5e38\u64ad\u653e\u7ed3\u675f\uff0c\u53ef\u4ee5\u4e0b\u53d1\u6e38\u620f\u5956\u52b1"), resetGame = !1, e._continuePlay()) : (console.log("\u64ad\u653e\u4e2d\u9014\u9000\u51fa\uff0c\u4e0d\u4e0b\u53d1\u6e38\u620f\u5956\u52b1"), t.showResult())
                    })
                },
                _clearGameInterVal: function () {
                    this.gameOverInterval && clearInterval(this.gameOverInterval)
                },
                showResult: function () {
                    cc.find("Canvas/goHome").active = !1, window.bannerAd && window.bannerAd.hide(), cc.find("Canvas/gameOver").active = !1, this._clearGameInterVal();
                    var e = cc.find("Canvas/gameResult");
                    e ? e.getComponent("game_result").showResult() : this.addPrefab("/prefab/gameResult", cc.find("Canvas"), function (e) {
                        e.getComponent("game_result").showResult()
                    })
                },
                addPrefab: function (e, t, n) {
                    cc.loader.loadRes(e, function (e, i) {
                        if (e) cc.log(e);
                        else {
                            var o = cc.instantiate(i);
                            o.parent = t, n(o)
                        }
                    })
                },
                start: function () {}
            }), cc._RF.pop()
        }, {}],
        game_result: [function (e, t, n) {
            "use strict";
            cc._RF.push(t, "45d8c1ztXlBeKAtPgUlcm+a", "game_result"), cc.Class({
                extends: cc.Component,
                properties: {},
                start: function () {},
                showResult: function () {
                    if (window.isHairScreen() ? this.node.y = -270 : this.node.y = -120, this.playAddFavAnimate(), this.node.zIndex = 999, this.node.active = !0, cc.find("new_score_cup", this.node).active = !1, cc.find("score", this.node).getComponent(cc.Label).string = cc.find("Canvas").getComponent("game").score, cc.find("max_score", this.node).getComponent(cc.Label).string = "\u5386\u53f2\u6700\u9ad8\u5206\uff1a" + window.player.max_score, this.scheduleOnce(function () {
                            window.showWxAd(), this.node.y = 0
                        }, window.player.delay), this.score > window.player.max_score && (setTimeout(function () {
                            var e = cc.find("Canvas/gameResult/new_score_cup");
                            e.active = !0;
                            var t = cc.sequence(cc.scaleTo(.3, 1.2, 1.2), cc.scaleTo(.2, 1, 1));
                            e.runAction(t)
                        }, 500), window.player.max_score = this.score, this._syncToServer(), "undefined" != typeof wx)) {
                        var e = [{
                            key: "score",
                            value: JSON.stringify({
                                wxgame: {
                                    score: this.score,
                                    update_time: Math.floor(Date.now() / 1e3)
                                }
                            })
                        }];
                        wx.setUserCloudStorage({
                            KVDataList: e,
                            success: function () {
                                console.log("KVDataList notify success")
                            },
                            fail: function () {
                                console.log("KVDataList notify fail")
                            },
                            complete: function () {
                                console.log("KVDataList notify complete")
                            }
                        })
                    }
                    "undefined" != typeof wx && (this._setRankPanel(), wx.postMessage({
                        message: "show_friend_rank",
                        openid: window.player.openid,
                        avatar: window.player.avatar,
                        score: window.player.max_score
                    }));
                    var t = {
                            openid: window.player.openid,
                            score: this.score,
                            fruitNum: this.fruitNum
                        },
                        n = new XMLHttpRequest;
                    n.onreadystatechange = function () {
                        4 == n.readyState && n.status >= 200 && n.status
                    }, n.open("POST", backupServer + router.overGame, !0), n.timeout = 3e3, n.setRequestHeader("Content-Type", "application/json"), n.send(JSON.stringify(t))
                },
                _syncToServer: function () {
                    var e = {
                            uid: window.player.uid,
                            score: this.score,
                            time: Date.parse(new Date),
                            sign: "C331117B46E8122C447FA123E8B2385B"
                        },
                        t = new XMLHttpRequest;
                    t.onreadystatechange = function () {
                        if (4 == t.readyState && t.status >= 200 && t.status < 400) {
                            var e = JSON.parse(t.responseText);
                            0 == e.code ? console.log("\u66f4\u65b0\u6210\u529f") : console.log(e.message)
                        }
                    }, t.open("POST", backupServer + router.updateScore, !0), t.timeout = 3e3, t.setRequestHeader("Content-Type", "application/json"), t.send(JSON.stringify(e))
                },
                _setRankPanel: function () {
                    var e = cc.find("rank", this.node);
                    e && e.destroy(), this.addPrefab("/prefab/rank", this.node, function (e) {
                        e.width = cc.winSize.width, e.height = cc.winSize.height
                    })
                },
                addPrefab: function (e, t, n) {
                    cc.loader.loadRes(e, function (e, i) {
                        if (e) cc.log(e);
                        else {
                            var o = cc.instantiate(i);
                            o.parent = t, n(o)
                        }
                    })
                },
                playAddFavAnimate: function () {
                    var e = cc.find("addFav", this.node);
                    e.setPosition(cc.v2(-25, 615)), window.isHairScreen() && (e.y += 65), e.runAction(cc.repeatForever(cc.sequence(cc.moveBy(.8, cc.v2(60, 0)), cc.moveBy(.8, cc.v2(-60, 0)))))
                },
                toHome: function () {
                    cc.director.loadScene("home")
                },
                toRank: function () {
                    cc.director.loadScene("rank")
                },
                newGame: function () {
                    cc.find("Canvas").getComponent("game").newGame()
                }
            }), cc._RF.pop()
        }, {}],
        game: [function (e, t, n) {
            "use strict";
            cc._RF.push(t, "460feQkkjdJp5OmvQMiXC4t", "game");
            cc.Class({
                extends: cc.Component,
                properties: {
                    player: {
                        default: null,
                        type: cc.Node
                    },
                    fruitPrefab: {
                        default: null,
                        type: cc.Prefab
                    },
                    baoxiangPrefab: {
                        default: null,
                        type: cc.Prefab
                    },
                    scoreDisplay: {
                        default: null,
                        type: cc.Label
                    },
                    levelDisplay: {
                        default: null,
                        type: cc.Label
                    },
                    pilePanel: {
                        default: null,
                        type: cc.Node
                    },
                    _activeKuwu: null,
                    activePile: null,
                    level: null,
                    gameOverInterval: null
                },
                onLoad: function () {},
                start: function () {
                    resetGame && this.newGame(), window.isHairScreen() && (cc.find("kuwuPanel", this.node) && (cc.find("kuwuPanel", this.node).getComponent(cc.Widget).bottom += 65), cc.find("numOfUserfulKuwu", this.node) && (cc.find("numOfUserfulKuwu", this.node).getComponent(cc.Widget).bottom += 65))
                },
                newGame: function () {
                    window.showWxAd(!0, !1), this.hideResult(), cc.find("Canvas/mask").active = !1, cc.find("Canvas/gameOver") && (cc.find("Canvas/gameOver").active = !1), cc.find("Canvas/background").getComponent("player").setTouchAction(), this.score = 0, this.level = 1, this.fruitNum = 0, this.loadGame(), this._setScore()
                },
                loadGame: function () {
                    cc.find("goHome", this.node).active = !1, this._showLevel();
                    var e = this.pilePanel.getComponent("pile_panel"),
                        t = cc.find("Canvas/kuwuPanel").getComponent("kuwu_num"),
                        n = this.node.getComponent("bingqi");
                    n.game = this, n.spawnNewBQ(), e.game = this, e.initPanel(), e.spawnNewPile();
                    var i = Math.round(Math.random() * this.level) % 9;
                    this.randomRotateType(i), t.game = this;
                    var o = 0;
                    o = this.level % 2 == 1 ? this.putSomethingOnPile(n) : this.putSomethingOnAccrossPile(n), t.initKuwuPanel(o), cc.find("Canvas/background").getComponent("player").setTouchAction()
                },
                randomRotateType: function (e) {
                    var t = this.pilePanel.getComponent("pile_panel"),
                        n = t.getRotateType();
                    if (e > 10 || e <= 0) t.setRotateType(n);
                    else {
                        if (0 == Math.round(100 * Math.random()) % e) return n = 3 - n, void t.setRotateType(n);
                        t.setRotateType(n)
                    }
                },
                putSomethingOnPile: function (e) {
                    var t = this.pilePanel.getComponent("pile_panel"),
                        n = [0, 1, 2, 3, 4, 5],
                        i = n[Math.floor(Math.random() * this.level) % n.length],
                        o = Math.floor(4 * Math.random()),
                        a = i + o;
                    a < 1 && (a = o = 1);
                    var c = Math.ceil((360 - 10 * (a - 1)) / a);
                    window.player.draw && 10 * Math.random() > 8 && (a += 1);
                    for (var s = 0; s < a; s++) {
                        var r = Math.floor(Math.random() * c) + 10 * (s - 1) + c * s;
                        if (s < i) {
                            var d = e.createKuwu();
                            d._angle = -r, t.mountKuwu(d)
                        } else if (s < i + o) {
                            var u = cc.instantiate(this.fruitPrefab),
                                l = Math.floor(6 * Math.random()) + 1;
                            cc.loader.loadRes("fruits/fruit" + l, cc.SpriteFrame, function (e, t) {
                                u.getComponent(cc.Sprite).spriteFrame = t
                            }), u._angle = r, t.mountFruit(u)
                        } else {
                            var h = cc.instantiate(this.baoxiangPrefab);
                            cc.log("bx", h), h._angle = r, t.mountBx(h)
                        }
                    }
                    return i
                },
                putSomethingOnAccrossPile: function (e) {
                    var t = this.pilePanel.getComponent("pile_panel"),
                        n = [0, 1, 2, 3],
                        i = n[Math.floor(Math.random() * this.level) % n.length];
                    if (i < 1) return 0;
                    for (var o = Math.ceil((300 - 10 * (i - 1)) / i), a = 0; a < i; a++) {
                        var c = Math.random() * o * a - 120,
                            s = e.createKuwu();
                        s.setPosition(cc.v2(-c, 100)), t.mountKuwu(s)
                    }
                    return i
                },
                setGameLevel: function (e) {
                    this.level = e
                },
                gainScore: function (e) {
                    this.score += e, this._setScore()
                },
                _setScore: function () {
                    this.scoreDisplay.string = "Score: " + this.score
                },
                _showLevel: function () {
                    this.levelDisplay.string = this.level + "/88"
                },
                gameOver: function () {
                    cc.find("goHome", this.node).active = !0, cc.find("Canvas/background").getComponent("player").removeTouchAction(), cc.find("Canvas/mask").active = !0;
                    var e = cc.find("Canvas/gameOver");
                    e ? e.getComponent("game_over").overGame() : this.addPrefab("/prefab/gameOver", this.node, function (e) {
                        e.getComponent("game_over").overGame()
                    })
                },
                hideResult: function () {
                    var e = cc.find("Canvas/gameResult");
                    e && (e.active = !1)
                },
                addShotFruitNum: function () {
                    this.fruitNum++, cc.find("fruitNum/num", this.node).getComponent(cc.Label).string = this.fruitNum
                },
                addPrefab: function (e, t, n) {
                    cc.loader.loadRes(e, function (e, i) {
                        if (e) cc.log(e);
                        else {
                            var o = cc.instantiate(i);
                            o.parent = t, n(o)
                        }
                    })
                },
                toHome: function () {
                    clearInterval(this.gameOverInterval), cc.director.loadScene("home")
                }
            }), cc._RF.pop()
        }, {}],
        home: [function (e, t, n) {
            "use strict";
            cc._RF.push(t, "d0f4b5x3WFLQaFf9Jrufyg0", "home"), cc.Class({
                extends: cc.Component,
                properties: {
                    taskPrefab: {
                        default: null,
                        type: cc.Prefab
                    }
                },
                start: function () {
                    this._date = 0, this._checkIsHairScreen() && cc.find("wallet", this.node) && (cc.find("wallet", this.node).getComponent(cc.Widget).top += 55), window.firstEnter ? this.showActivity() : this.closeActWind(), window.showWxAd()
                },
                showRank: function () {
                    cc.director.loadScene("rank")
                },
                showActivity: function () {
                    cc.find("Canvas/mask").active = !0, cc.find("Canvas/activityPanel").active = !0, window.firstEnter = !1
                },
                showTasks: function () {
                    var e = this;
                    this.httpGet(window.backupServer + router.getTasks + "?openid=" + window.player.openid, function (t) {
                        if (0 == t.code) {
                            var n = cc.find("Canvas/taskPanel"),
                                i = cc.find("tasks/view/content", n);
                            if (i.children.length > 0)
                                for (var o = i.children.length - 1; o >= 0; o--) i.children[o].destroy();
                            for (var a = "", c = function (n) {
                                    var o = cc.instantiate(e.taskPrefab);
                                    cc.find("desc", o).getComponent(cc.Label).string = t.data[n].desc, cc.find("num", o).getComponent(cc.Label).string = "x" + t.data[n].award, a = -1 == t.data[n].status ? 0 == t.data[n].button_type ? "buttons/btn-href" : "buttons/btn-share" : 0 == t.data[n].status ? "buttons/btn-receive" : "buttons/btn-received", cc.loader.loadRes(a, cc.SpriteFrame, function (e, t) {
                                        cc.find("button", o).getComponent(cc.Sprite).spriteFrame = t
                                    }), cc.find("button", o).customerParams = {
                                        task: t.data[n].id,
                                        type: t.data[n].button_type,
                                        status: t.data[n].status
                                    }, cc.find("button", o).on("click", e.taskClickCallback, o), i.addChild(o)
                                }, s = 0; s < t.data.length; s++) c(s);
                            n.active = !0, cc.find("Canvas/mask").active = !0
                        } else Alert("\u7f51\u7edc\u5f00\u5c0f\u5dee\u4e86\uff0c\u8bf7\u91cd\u65b0\u5c1d\u8bd5\uff01")
                    })
                },
                closeTaskWind: function () {
                    cc.find("Canvas/taskPanel").active = !1, cc.find("Canvas/mask").active = !1
                },
                closeActWind: function () {
                    cc.find("Canvas/activityPanel").active = !1, cc.find("Canvas/mask").active = !1
                },
                connectCustomer: function () {
                    window.wx && (wx.openCustomerServiceConversation ? wx.openCustomerServiceConversation({}) : wx.showModal({
                        title: "\u63d0\u793a",
                        content: "\u8bf7\u5347\u7ea7\u5fae\u4fe1\u7248\u672c",
                        success: function (e) {
                            e.confirm ? console.log("\u7528\u6237\u70b9\u51fb\u786e\u5b9a") : e.cancel && console.log("\u7528\u6237\u70b9\u51fb\u53d6\u6d88")
                        }
                    })), this.tabSettingPanel()
                },
                tabSettingPanel: function () {
                    cc.find("setPanel/panel", this.node).active ? cc.find("setPanel/panel", this.node).active = !1 : (cc.find("setPanel/panel", this.node).active = !0, window.sound ? (cc.find("setPanel/panel/music", this.node).active = !0, cc.find("setPanel/panel/noMusic", this.node).active = !1) : (cc.find("setPanel/panel/noMusic", this.node).active = !0, cc.find("setPanel/panel/music", this.node).active = !1))
                },
                tabSound: function () {
                    window.sound ? window.sound = !1 : window.sound = !0, cc.log("window.sound", window.sound), this.tabSettingPanel()
                },
                taskClickCallback: function (e) {
                    var t = e.node.customerParams.task,
                        n = e.node.customerParams.type,
                        i = e.node.customerParams.status;
                    if (0 != n || -1 != i) {
                        if (1 == n && -1 == i) return cc.find("Wechat").getComponent("share").share(), window.shareTime++, void(window.shareTime >= 3 && (window.shareTime = 0, e.node.customerParams.status = 0, cc.loader.loadRes("buttons/btn-receive", cc.SpriteFrame, function (t, n) {
                            e.node.getComponent(cc.Sprite).spriteFrame = n
                        })));
                        if (0 == i) {
                            var o = wx.createRewardedVideoAd({
                                adUnitId: window.player.ad
                            });
                            o.show().catch(function (e) {
                                o.load().then(function () {
                                    return o.show()
                                })
                            }), o.onError(function (e) {
                                Alert("\u54ce\u5440\uff0c\u5e7f\u544a\u90fd\u83b7\u53d6\u5931\u8d25\u4e86!")
                            }), o.onClose(function (n) {
                                if (n && n.isEnded || void 0 === n) {
                                    console.log("\u6b63\u5e38\u64ad\u653e\u7ed3\u675f\uff0c\u53ef\u4ee5\u4e0b\u53d1\u6e38\u620f\u5956\u52b1");
                                    var i = {
                                            openid: window.player.openid,
                                            task: t
                                        },
                                        o = new XMLHttpRequest;
                                    o.onreadystatechange = function () {
                                        if (4 == o.readyState && o.status >= 200 && o.status < 400) {
                                            var t = JSON.parse(o.responseText);
                                            0 == t.code && (e.node.customerParams.status = 1, cc.loader.loadRes("buttons/btn-received", cc.SpriteFrame, function (t, n) {
                                                e.node.getComponent(cc.Sprite).spriteFrame = n
                                            }), cc.find("Canvas/wallet/num").getComponent(cc.Label).string = t.data)
                                        }
                                    }, o.open("POST", backupServer + router.getTaskAward, !1), o.timeout = 2e3, o.setRequestHeader("Content-Type", "application/json"), o.send(JSON.stringify(i))
                                } else console.log("\u64ad\u653e\u4e2d\u9014\u9000\u51fa\uff0c\u4e0d\u4e0b\u53d1\u6e38\u620f\u5956\u52b1")
                            })
                        }
                    } else cc.director.loadScene("play")
                },
                _checkIsHairScreen: function () {
                    var e = cc.view.getFrameSize();
                    return Math.abs(e.width / e.height - 1125 / 2436) < .01
                },
                httpGet: function (e, t) {
                    var n = new XMLHttpRequest;
                    n.onreadystatechange = function () {
                        if (4 == n.readyState && n.status >= 200 && n.status < 400) {
                            var e = JSON.parse(n.responseText);
                            t(e)
                        }
                    }, n.open("GET", e, !0), n.timeout = 5e3, n.setRequestHeader("Content-Type", "application/json"), n.send()
                },
                share: function () {
                    cc.find("Wechat").getComponent("share").share()
                },
                showMacSp: function () {
                    var e = this;
                    cc.find("Canvas/mask").active = !1, cc.find("Canvas/activityPanel").active = !1, cc.find("Canvas/mac").active = !0, this.httpGet(backupServer + window.router.getKhSp + "?openid=" + window.player.openid, function (t) {
                        if (t.data.length > 0) {
                            cc.find("mac/label", e.node).active = !1;
                            for (var n = 0; n < t.data.length; n++) {
                                cc.find("mac/mac-" + t.data[n], e.node).active = !0
                            }
                        } else cc.find("mac/label", e.node).active = !0
                    })
                },
                closeMac: function () {
                    cc.find("Canvas/mask").active = !1, cc.find("Canvas/mac").active = !1
                },
                showAd: function (e) {
                    var t = wx.createRewardedVideoAd({
                        adUnitId: window.player.ad
                    });
                    t.show().catch(function (e) {
                        t.load().then(function () {
                            return t.show()
                        })
                    }), t.onError(function (e) {
                        Alert("\u54ce\u5440\uff0c\u5e7f\u544a\u90fd\u83b7\u53d6\u5931\u8d25\u4e86!")
                    }), t.onClose(function (t) {
                        t && t.isEnded || void 0 === t ? (console.log("\u6b63\u5e38\u64ad\u653e\u7ed3\u675f\uff0c\u53ef\u4ee5\u4e0b\u53d1\u6e38\u620f\u5956\u52b1"), e()) : console.log("\u64ad\u653e\u4e2d\u9014\u9000\u51fa\uff0c\u4e0d\u4e0b\u53d1\u6e38\u620f\u5956\u52b1")
                    })
                }
            }), cc._RF.pop()
        }, {}],
        kuwu_num: [function (e, t, n) {
            "use strict";
            cc._RF.push(t, "bd631VLjQBIoaoP7dE5DAZY", "kuwu_num"), cc.Class({
                extends: cc.Component,
                properties: {
                    _num: 0,
                    counterPrefab: cc.Prefab,
                    sprite: {
                        default: null,
                        type: cc.SpriteFrame
                    }
                },
                onLoad: function () {
                    this.counterPool = new cc.NodePool;
                    for (var e = 0; e < 10; ++e) {
                        var t = cc.instantiate(this.counterPrefab);
                        this.counterPool.put(t)
                    }
                },
                initKuwuPanel: function (e) {
                    var t = 0;
                    t = this.game.level % 2 == 0 ? (t = window.initFBNum - e) > 1 ? t : 1 : window.initKuwuNum, this.setNum(t), this.showKuwuNum();
                    for (var n = this.node.getChildren(), i = 0; i < n.length; i++) n[i].destroy();
                    for (i = 0; i < this._num; i++) {
                        var o = this.createCounter();
                        o.active = !0, this.node.addChild(o)
                    }
                    this.node.active = !0
                },
                setNum: function (e) {
                    this._num = e
                },
                getNum: function () {
                    return this._num
                },
                createCounter: function () {
                    var e = null;
                    return (e = this.counterPool.size() > 0 ? this.counterPool.get() : cc.instantiate(this.counterPrefab)).getComponent(cc.Sprite).spriteFrame = this.sprite, e
                },
                useKuwu: function () {
                    this._num && (this._num--, this.showKuwuNum(), 0 == this._num ? this.node.getChildren()[this._num].active = !1 : this.counterPool.put(this.node.getChildren()[this._num]))
                },
                showKuwuNum: function () {
                    cc.find("Canvas/numOfUserfulKuwu").getComponent(cc.Label).string = "x" + this._num
                }
            }), cc._RF.pop()
        }, {}],
        login: [function (e, t, n) {
            "use strict";
            cc._RF.push(t, "694da/bSF5Mb4YpjWE9ZxIL", "login"), cc.Class({
                extends: cc.Component,
                properties: {
                    getInfoBtn: null
                },
                onLoad: function () {},
                start: function () {
                    "undefined" != typeof wx && (wx.showShareMenu(), this._wxlogin())
                },
                _wxlogin: function () {
                    var e = this;
                    wx.login({
                        success: function (t) {
                            t.code ? wx.request({
                                url: window.backupServer + "/login",
                                data: {
                                    code: t.code
                                },
                                success: function (t) {
                                    var n = t.data;
                                    window.player.uid = n.data.user.uid, window.player.token = n.data.user.token, window.player.max_score = n.data.user.score, window.player.can_share_to_live = n.data.config.open_share, window.player.avatar = n.data.user.avatar, window.player.openid = n.data.user.openid, window.player.delay = n.data.config.delay, window.player.draw = n.data.config.draw, "" == n.data.user.nickname && e._getUserInfo();
                                    var i = cc.find("Canvas/wallet");
                                    i && (cc.find("num", i).getComponent(cc.Label).string = n.data.user.gold_coins)
                                }
                            }) : console.log("\u767b\u5f55\u5931\u8d25\uff01" + t.errMsg)
                        }
                    })
                },
                _getUserInfo: function () {
                    var e = this;
                    if ("undefined" != typeof wx) {
                        var t = cc.find("Canvas/button"),
                            n = cc.view.getFrameSize().width / cc.winSize.width,
                            i = cc.view.getFrameSize().height / cc.winSize.height;
                        this.getInfoBtn = wx.createUserInfoButton({
                            type: "text",
                            text: "",
                            style: {
                                left: (t.position.x - t.width / 2 + cc.winSize.width / 2) * n,
                                top: (cc.winSize.height - (t.position.y + cc.winSize.height / 2 + t.height / 2)) * i,
                                width: t.width * n,
                                height: t.height * i
                            }
                        }), this.getInfoBtn.onTap(function (t) {
                            e.getInfoBtn.destroy(), cc.director.loadScene("play"), "getUserInfo:ok" == t.errMsg && e._post(t, function () {
                                console.log("ask login")
                            })
                        })
                    }
                },
                _post: function (e, t) {
                    var n = {
                            avatar_url: e.userInfo.avatarUrl,
                            nick_name: e.userInfo.nickName,
                            open_id: window.player.open_id
                        },
                        i = new XMLHttpRequest;
                    i.onreadystatechange = function () {
                        if (4 == i.readyState && i.status >= 200 && i.status < 400) {
                            var e = JSON.parse(i.responseText);
                            0 == e.code ? console.log("\u7528\u6237\u6570\u636e\u4fdd\u5b58\u6210\u529f") : console.log(e.message), t()
                        }
                    }, i.open("POST", backupServer + router.saveUserInfo, !0), i.timeout = 5e3, i.setRequestHeader("Content-Type", "application/json"), i.send(JSON.stringify(n))
                }
            }), cc._RF.pop()
        }, {}],
        pile_panel: [function (e, t, n) {
            "use strict";
            cc._RF.push(t, "f85b1VhrVlG47Mga3FRXdJx", "pile_panel");
            cc.Class({
                extends: cc.Component,
                properties: {
                    _rotateType: 1,
                    kuwuGroup: null,
                    game: null,
                    speed: 1.5,
                    hitKuwu: {
                        default: null,
                        type: cc.AudioClip
                    },
                    hitPile: {
                        default: null,
                        type: cc.AudioClip
                    },
                    hitFruit: {
                        default: null,
                        type: cc.AudioClip
                    },
                    breakPile: {
                        default: null,
                        type: cc.AudioClip
                    },
                    perfect: {
                        default: null,
                        type: cc.AudioClip
                    }
                },
                onLoad: function () {
                    this.needChangeSpeed = !1
                },
                start: function () {},
                spawnNewPile: function () {
                    var e = this;
                    this.activePile && this.activePile.destroy(), this.game.level % 2 == 1 ? this.game.addPrefab("/prefab/pile", this.node, function (t) {
                        e.node.x = 0, e.node.rotation = 0, e.activePile = t
                    }) : this.game.addPrefab("/prefab/hen_pile", this.node, function (t) {
                        e.node.x = 0, e.node.rotation = 0, e.activePile = t
                    })
                },
                initPanel: function () {
                    this.node.setPosition(cc.v2(0, 240)), this.node.rotation = 0, this.node.zIndex = 100, this.clearAllKuwu(), this.clearAllFruits()
                },
                setRotateType: function (e) {
                    this._rotateType = e
                },
                getRotateType: function (e) {
                    return this._rotateType
                },
                fightKuwu: function (e) {
                    var t = this;
                    cc.log("flag");
                    for (var n = this, i = this.game.getComponent("bingqi"), o = -this.node.rotation; o < 0;) o += 360;
                    for (var a = [((o %= 360) - kuwuAngle / 2 + 360) % 360, (o + kuwuAngle / 2 + 360) % 360], c = cc.find("pileKuwuPanel", this.node).getChildren(), s = cc.find("pileFruitPanel", this.node).getChildren(), r = cc.find("baoxiangPanel", this.node).getChildren(), d = 0; d < c.length; d++) {
                        for (var u = c[d].rotation; u < 0;) u += 360;
                        var l = [((u %= 360) - kuwuAngle / 2 + 360) % 360, (u + kuwuAngle / 2 + 360) % 360];
                        if (this._checkCollision(l, a, kuwuAngle)) return window.sound && cc.audioEngine.play(this.hitKuwu, !1), i.kuwuFalldownAnimation(function () {
                            i.removeActiveBQ("kw"), t.node.zIndex = 0, n.game.gameOver()
                        }), !1
                    }
                    var h = hitScores.normal,
                        p = cc.find("Canvas/addScore");
                    for (d = 0; d < s.length; d++) {
                        for (var f = s[d].rotation + 180; f < 0;) f += 360;
                        l = [((f %= 360) - window.fruitAngle / 2 + 360) % 360, (f + window.fruitAngle / 2 + 360) % 360];
                        if (this._checkCollision(l, a, window.fruitAngle)) {
                            window.sound && cc.audioEngine.play(this.hitFruit, !1), h = 5, n.game.addShotFruitNum(), s[d].destroy(), p.setPosition(0, 100), p.scale = 1, p.zIndex = 9999, p.active = !0, p.runAction(cc.sequence(cc.spawn(cc.moveTo(.5, 0, 280), cc.scaleTo(.5, 1.5, 1.5)), cc.callFunc(function () {
                                p.active = !1
                            })));
                            break
                        }
                    }
                    for (d = 0; d < r.length; d++) {
                        for (var w = r[d].rotation + 180; w < 0;) w += 360;
                        l = [((w %= 360) - window.fruitAngle / 2 + 360) % 360, (w + window.fruitAngle / 2 + 360) % 360];
                        if (this._checkCollision(l, a, window.baoxiangAngle)) {
                            window.sound && cc.audioEngine.play(this.perfect, !1), r[d].destroy(), Alert("\u606d\u559c\u4f60\uff0c\u523a\u4e2d\u4e86\u5b9d\u7bb1\uff0c\u770b\u89c6\u9891\u6709\u673a\u4f1a\u83b7\u5f97\u7a00\u6709\u53e3\u7ea2\u788e\u7247\u54e6\uff01", function () {
                                var e = wx.createRewardedVideoAd({
                                    adUnitId: "adunit-bb46c47c0dd3e744"
                                });
                                e.show().catch(function (t) {
                                    e.load().then(function () {
                                        return e.show()
                                    })
                                }), e.onError(function (e) {
                                    Alert("\u54ce\u5440\uff0c\u5e7f\u544a\u90fd\u83b7\u53d6\u5931\u8d25\u4e86!")
                                }), e.onClose(function (e) {
                                    if (e && e.isEnded || void 0 === e) {
                                        var t = {
                                                openid: window.player.openid
                                            },
                                            n = new XMLHttpRequest;
                                        n.onreadystatechange = function () {
                                            if (4 == n.readyState && n.status >= 200 && n.status < 400) {
                                                var e = JSON.parse(n.responseText);
                                                Alert(e.data)
                                            } else;
                                        }, n.open("POST", backupServer + router.openBox, !0), n.timeout = 3e3, n.setRequestHeader("Content-Type", "application/json"), n.send(JSON.stringify(t))
                                    } else Alert("\u545c\u545c\u545c\uff0c\u4f60\u653e\u5f03\u4e86\u9886\u53d6")
                                })
                            });
                            break
                        }
                    }
                    if (e._angle = o, this.mountKuwu(e), this.game.gainScore(h), cc.find("Canvas/kuwuPanel").getComponent("kuwu_num").getNum() <= 1) {
                        window.sound && cc.audioEngine.play(this.breakPile, !1), this.activePile.destroy();
                        var m = cc.find("Canvas/animatePanel").getComponent("break_animate");
                        for (d = 0; d < s.length; d++) s[d].destroy();
                        for (d = 0; d < r.length; d++) r[d].destroy();
                        return m.playPileBreakAction(function () {
                            console.log("\u5f00\u59cb\u4e0b\u4e00\u628a"), t.game.level++, t.game.loadGame()
                        }), !1
                    }
                    return window.sound && cc.audioEngine.play(this.hitPile, !1), this.node.runAction(cc.sequence(cc.moveBy(.05, cc.v2(0, 20)), cc.moveBy(.05, cc.v2(0, -20)))), this.game.randomRotateType(10), !0
                },
                fightFeibiao: function (e) {
                    var t = this;
                    if (e.x < this.node.x - 260 || e.x > this.node.x + 260) return console.log("\u6728\u5934\u90fd\u6ca1\u78b0\u5230"), !1;
                    for (var n = this, i = this.game.getComponent("bingqi"), o = cc.find("pileKuwuPanel", this.node).getChildren(), a = cc.find("pileFruitPanel", this.node).getChildren(), c = 0, s = (window.kuwuAngle + window.fbAngle) / 2, r = 0; r < o.length; r++)
                        if (c = o[r].x > 0 ? Math.abs(o[r].x - -this.node.x) : Math.abs(-this.node.x - o[r].x), cc.log(o[r].x, this.node.x), !(c > s)) return window.sound && cc.audioEngine.play(this.hitKuwu, !1), i.fbFallDownAnimation(function () {
                            i.removeActiveBQ("fb"), t.node.zIndex = 0, n.game.gameOver()
                        }), !1;
                    var d = hitScores.notEasy,
                        u = cc.find("Canvas/addScore"),
                        l = (window.fruitAngle + window.fbAngle) / 2;
                    for (r = 0; r < a.length; r++) {
                        var h = a[r].x + this.node.x;
                        if (!((c = h >= 0 ? h : -h) > l)) {
                            window.sound && cc.audioEngine.play(this.hitFruit, !1), d = 5, a[r].destroy(), u.setPosition(0, 100), u.scale = 1, u.active = !0, u.runAction(cc.sequence(cc.spawn(cc.moveTo(.5, 0, 280), cc.scaleTo(.5, 1.5, 1.5)), cc.callFunc(function () {
                                u.active = !1
                            })));
                            break
                        }
                    }
                    if (e.offset = this.node.x, this.mountFeibiao(e), this.game.gainScore(d), cc.find("Canvas/kuwuPanel").getComponent("kuwu_num").getNum() <= 1) {
                        window.sound && cc.audioEngine.play(this.hitFruit, !1), this.activePile.destroy();
                        var p = cc.find("Canvas/animatePanel").getComponent("break_animate");
                        for (r = 0; r < a.length; r++) a[r].destroy();
                        return p.playCroBreakAction(function () {
                            console.log("\u5f00\u59cb\u4e0b\u4e00\u628a"), t.game.level++, t.game.loadGame()
                        }), !1
                    }
                    return window.sound && cc.audioEngine.play(this.hitPile, !1), this.node.runAction(cc.sequence(cc.moveBy(.05, cc.v2(0, 20)), cc.moveBy(.05, cc.v2(0, -20)))), this.game.randomRotateType(10), !0
                },
                _checkCollision: function (e, t, n) {
                    e[1] < e[0] && (e[1] += 360), t[1] < t[0] && (t[1] += 360);
                    var i = (e[0] + e[1]) / 2 % 360,
                        o = (t[0] + t[1]) / 2 % 360,
                        a = Math.abs(i - o);
                    return a >= 180 && (a = 360 - a), a < n
                },
                mountKuwu: function (e) {
                    e.parent = cc.find("pileKuwuPanel", this.node), this.game.level % 2 == 1 && (e.rotation = e._angle, e.position = cc.v2(0, 0))
                },
                mountFeibiao: function (e) {
                    e.parent = cc.find("pileKuwuPanel", this.node), e.setPosition(cc.v2(-e.offset, 100))
                },
                mountFruit: function (e) {
                    e.parent = cc.find("pileFruitPanel", this.node), this.game.level % 2 == 1 && (e.anchorY = -2.7, e.rotation = e._angle, e.position = cc.v2(0, 0))
                },
                mountBx: function (e) {
                    e.parent = cc.find("baoxiangPanel", this.node), e.anchorY = -2.5, e.rotation = e._angle, e.position = cc.v2(0, 0)
                },
                clearAllKuwu: function () {
                    for (var e = cc.find("pileKuwuPanel", this.node).getChildren(), t = 0; t < e.length; t++) e[t].destroy()
                },
                clearAllFruits: function () {
                    for (var e = cc.find("pileFruitPanel", this.node).getChildren(), t = 0; t < e.length; t++) e[t].destroy()
                },
                changeSpeed: function () {
                    var e = 5 * Math.random();
                    e < 1 ? this.speed = 1 : e > 4.5 && (this.speed = 6), this.rotateRandomAngle = 70 * e + 120
                },
                rotateQuickly: function () {
                    this.canRotate = !1;
                    var e = this;
                    this.node.runAction(cc.sequence(cc.rotateBy(2, 900), cc.callFunc(function () {
                        e.canRotate = !0
                    })))
                },
                rotateSlowly: function () {
                    this.canRotate = !1;
                    var e = this;
                    this.node.runAction(cc.sequence(cc.rotateBy(1, 60), cc.callFunc(function () {
                        e.canRotate = !0
                    })))
                },
                update: function (e) {
                    if (this.game.level % 2 == 0) return this.speed = 2, void(1 == this._rotateType ? (this.node.x += this.speed, this.node.x > 180 && (this._rotateType = 2)) : (this.node.x -= this.speed, this.node.x < -180 && (this._rotateType = 1)));
                    if (1 == this._rotateType) {
                        if (this.needChangeSpeed) {
                            if (this.speedFlag) {
                                this.speed += .01;
                                var t = 3
                            } else {
                                this.speed -= .01;
                                t = 3
                            }
                            Math.abs(this.speed) >= t && (this.needChangeSpeed = !1)
                        } else {
                            var n = 1e3 * Math.random();
                            n < 1 ? (this.speedFlag = !0, this.needChangeSpeed = !0) : n > 998 ? (this.speedFlag = !1, this.needChangeSpeed = !0) : this.needChangeSpeed = !1, this.speed = 1.5
                        }
                        this.node.rotation += this.speed
                    } else this.speed = Math.abs(this.speed) < 1 ? -1.5 : this.speed, this.node.rotation -= this.speed
                }
            }), cc._RF.pop()
        }, {}],
        pk: [function (e, t, n) {
            "use strict";
            cc._RF.push(t, "6d4aeV+3ZdNYLir0s5oeeRo", "pk"), cc.Class({
                extends: cc.Component,
                properties: {},
                start: function () {},
                initPanel: function () {},
                mountFruit: function () {},
                mountKuwu: function () {}
            }), cc._RF.pop()
        }, {}],
        plate_panel: [function (e, t, n) {
            "use strict";
            cc._RF.push(t, "eda2dMPwnlIjbESoo/4Tscb", "plate_panel");
            cc.Class({
                extends: cc.Component,
                properties: {},
                start: function () {
                    this._rotateType = 1, this.speed = 1
                },
                update: function (e) {
                    if (1 == this._rotateType) {
                        if (1 == this.changeSpeed || 0 == this.changeSpeed) {
                            if (0 == this.changeSpeed) {
                                this.changeSpeed = 1;
                                var t = 10 * Math.random();
                                this.speedFlag = t < 4
                            }
                            if (this.speedFlag) {
                                this.speed += .01;
                                var n = 1.5
                            } else {
                                this.speed -= .01;
                                n = 1.5
                            }
                            Math.abs(this.speed) >= n && (this.changeSpeed = -1)
                        } else(this.changeSpeed = -1) && (this.speed > .01 ? this.speed -= .01 : this.speed < -.01 ? this.speed += .01 : (this.speed = 0, this.changeSpeed = 0));
                        this.node.rotation += this.speed
                    } else this.node.rotation -= this.speed
                }
            }), cc._RF.pop()
        }, {}],
        player: [function (e, t, n) {
            "use strict";
            cc._RF.push(t, "3d4010saTNI1aAdSalAx1D6", "player"), cc.Class({
                extends: cc.Component,
                properties: {},
                onLoad: function () {
                    this.setTouchAction()
                },
                removeTouchAction: function () {
                    this.node.off(cc.Node.EventType.TOUCH_START, this.startShot, this)
                },
                setTouchAction: function () {
                    this.node.on(cc.Node.EventType.TOUCH_START, this.startShot, this)
                },
                startShot: function (e) {
                    var t = cc.find("Canvas/kuwuPanel").getComponent("kuwu_num"),
                        n = cc.find("Canvas").getComponent("bingqi");
                    t.getNum() <= 0 ? console.log("\u8fd9\u4e00\u5173\u90fd\u88ab\u4f60\u6254\u5b8c\u4e86\uff0c\u5f00\u59cb\u4e0b\u4e00\u8f6e...") : n.game.level % 2 == 1 ? n.kuwuFly() : n.fbFly()
                }
            }), cc._RF.pop()
        }, {}],
        rank: [function (e, t, n) {
            "use strict";
            cc._RF.push(t, "5a08c9MJ+hOVbIxWhdr6zkF", "rank"), cc.Class({
                extends: cc.Component,
                properties: {
                    display: {
                        default: null,
                        type: cc.Sprite
                    },
                    worldPanel: {
                        default: null,
                        type: cc.Node
                    },
                    friendsPanel: {
                        default: null,
                        type: cc.Node
                    },
                    personPrefab: cc.Prefab
                },
                onLoad: function () {
                    this._time = 0, this.page = 1, this.showType = 1, this.personPool = new cc.NodePool;
                    for (var e = 0; e < 6; ++e) {
                        var t = cc.instantiate(this.personPrefab);
                        this.personPool.put(t)
                    }
                },
                start: function () {
                    window.isHairScreen() && (cc.find("title", this.node) && (cc.find("title", this.node).getComponent(cc.Widget).top += 55), cc.find("back", this.node) && (cc.find("back", this.node).getComponent(cc.Widget).top += 55)), this.tex = new cc.Texture2D, this.showFriendsRank()
                },
                gobackHome: function () {
                    cc.director.loadScene("home")
                },
                switchToFriendsRank: function () {
                    this.page = 1, this.showType = 1, this.showFriendsRank()
                },
                switchToWorldRank: function () {
                    this.page = 1, this.showType = 2, this.showWorldRank()
                },
                showFriendsRank: function () {
                    window.bannerAd && window.bannerAd.hide(), this.worldPanel.active = !1, this.friendsPanel.active = !0, cc.find("loading", this.node).active = !1, cc.find("content/myScore", this.node).active = !1, cc.find("content/tips", this.node).active = !0;
                    var e = this.page > 1 ? this.page : 1;
                    window.wx && wx.postMessage({
                        message: "show_all_friend_rank",
                        page: e
                    })
                },
                showWorldRank: function () {
                    window.bannerAd && window.bannerAd.hide(), this.worldPanel.active = !0, this.friendsPanel.active = !1, cc.find("content/myScore", this.node).active = !0, cc.find("content/tips", this.node).active = !1;
                    var e = this,
                        t = this.page > 1 ? this.page : 1;
                    this.loading();
                    var n = new XMLHttpRequest;
                    n.onreadystatechange = function () {
                        if (4 == n.readyState && n.status >= 200 && n.status < 400) {
                            var i = JSON.parse(n.responseText);
                            if (0 != i.code) return console.log("\u6392\u884c\u699c\u83b7\u53d6\u5931\u8d25", i), void(cc.find("loading", e.node).getComponent(cc.Label).string = "\u54ce\u5466\u5582\uff0c\u7f51\u7edc\u4e0d\u7ed9\u529b\u5440");
                            cc.find("loading", e.node).active = !1;
                            for (var o = function (n) {
                                    var o = e.createPerson(),
                                        a = i.data.list[n],
                                        c = 6 * (t - 1) + n + 1;
                                    if (c > 3) cc.find("num_label", o).getComponent(cc.Label).string = c, cc.find("num_label", o).active = !0, cc.find("num_pic", o).active = !1;
                                    else {
                                        var s = "rank" + c;
                                        cc.loader.loadRes(s, cc.SpriteFrame, function (e, t) {
                                            cc.find("num_pic", o).getComponent(cc.Sprite).spriteFrame = t
                                        }), cc.find("num_label", o).active = !1, cc.find("num_pic", o).active = !0
                                    }
                                    e._createImage(cc.find("avatar", o), a.avatar), a.nickname.length > 6 && (a.nickname = a.nickname.substring(0, 5) + "..."), cc.find("name", o).getComponent(cc.Label).string = a.nickname, cc.find("score", o).getComponent(cc.Label).string = a.score, o.active = !0, o.parent = e.worldPanel
                                }, a = 0; a < i.data.list.length; a++) o(a);
                            if (e.page > 1) return;
                            cc.find("content/myScore/row/num", e.node).getComponent(cc.Label).string = i.data.rank_num, cc.find("content/myScore/row/score", e.node).getComponent(cc.Label).string = window.player.max_score, e._createImage(cc.find("content/myScore/row/avatar", e.node), window.player.avatar)
                        }
                    }, n.open("GET", backupServer + router.showWorldRank + "?openid=" + window.player.openid + "&page=" + t, !0), n.timeout = 5e3, n.setRequestHeader("Content-Type", "application/json"), n.send()
                },
                beforePage: function () {
                    this.page <= 1 ? this.page = 1 : (this.page--, 1 != this.showType ? this.showWorldRank() : this.showFriendsRank())
                },
                nextPage: function () {
                    this.page++, 1 != this.showType ? this.showWorldRank() : this.showFriendsRank()
                },
                createPerson: function () {
                    return this.personPool.size() > 0 ? this.personPool.get() : cc.instantiate(this.personPrefab)
                },
                loading: function () {
                    var e = cc.find("loading", this.node);
                    e.getComponent(cc.Label).string = "\u73a9\u547d\u52a0\u8f7d\u4e2d......", cc.find("loading", this.node).active = !0;
                    for (var t = this.worldPanel.children.length - 1; t >= 0; t--) this.personPool.put(this.worldPanel.children[t])
                },
                _createImage: function (e, t) {
                    t || (t = "https://wx.qlogo.cn/mmopen/vi_32/Q0j4TwGTfTIvmDHELRCibeVN1m9BBFxuJkcB2JCicJjkt6a1aNFWTadg6DoVsersFSicEkllVWQrYYsQicOEvuo9EA/132");
                    var n = wx.createImage();
                    n.onload = function () {
                        var t = new cc.Texture2D;
                        t.initWithElement(n), t.handleLoadedTexture(), e.getComponent(cc.Sprite).spriteFrame = new cc.SpriteFrame(t)
                    }, n.src = t
                },
                _updateSubDomainCanvas: function () {
                    if (this.tex) {
                        console.log("_updateSubDomainCanvas");
                        var e = wx.getOpenDataContext().canvas;
                        this.tex.initWithElement(e), this.tex.handleLoadedTexture(), this.display.spriteFrame = new cc.SpriteFrame(this.tex)
                    }
                },
                update: function (e) {
                    window.wx && (this._time += e, this._time > 1 && (this._updateSubDomainCanvas(), this._time = 0))
                }
            }), cc._RF.pop()
        }, {}],
        result_rank: [function (e, t, n) {
            "use strict";
            cc._RF.push(t, "57c04Jyj15EUq7x8IQkIRzS", "result_rank"), cc.Class({
                extends: cc.Component,
                properties: {
                    display: {
                        default: null,
                        type: cc.Sprite
                    }
                },
                onLoad: function () {
                    this._time = 0
                },
                start: function () {
                    this.tex = new cc.Texture2D
                },
                _updateSubDomainCanvas: function () {
                    if (this.tex) {
                        var e = wx.getOpenDataContext().canvas;
                        this.tex.initWithElement(e), this.tex.handleLoadedTexture(), this.display.spriteFrame = new cc.SpriteFrame(this.tex)
                    }
                },
                update: function (e) {
                    window.wx && (this._time += e, this._time > 1 && (this._updateSubDomainCanvas(), this._time = 0))
                }
            }), cc._RF.pop()
        }, {}],
        share: [function (e, t, n) {
            "use strict";
            cc._RF.push(t, "97b4eNwFCVK7Y7bMUCvjo/f", "share"), cc.Class({
                extends: cc.Component,
                properties: {},
                start: function () {
                    this.onShare()
                },
                onShare: function () {
                    "undefined" != typeof wx && this.doShare(0)
                },
                share: function () {
                    "undefined" != typeof wx && this.doShare(1)
                },
                doShare: function (e) {
                    var t = {
                            title: "\u5feb\u6765\u548c\u6211\u4e00\u8d77\u6765\u73a9\u98de\u9556\u5427",
                            imageUrlId: "RSIH103lT9Sqo55sKB0TlA",
                            imageUrl: "https://mmocgame.qpic.cn/wechatgame/TWm3ibOJnqB36xZ20P83De7Niaiaje4bEAx7Pb6LhwsUhsj1TKzGKiapZI5XvawvmyuV/0"
                        },
                        n = new XMLHttpRequest;
                    n.onreadystatechange = function () {
                        if (4 == n.readyState && n.status >= 200 && n.status < 400) {
                            var i = JSON.parse(n.responseText);
                            0 == i.code && (t.title = i.data.title, t.imageUrlId = i.data.image_url_id, t.imageUrl = i.data.image_url), 0 == e ? wx.onShareAppMessage(function () {
                                return t
                            }) : wx.shareAppMessage(t)
                        }
                    }, n.open("GET", backupServer + router.getShareMessage, !0), n.send()
                }
            }), cc._RF.pop()
        }, {}],
        start: [function (e, t, n) {
            "use strict";
            cc._RF.push(t, "7acffr1czREDIJDFY4IDk+k", "start"), cc.Class({
                extends: cc.Component,
                properties: {},
                onLoad: function () {
                    resetGame = !0, this.buttonAnimate()
                },
                buttonAnimate: function () {
                    this.getComponent(cc.Animation).play("start_game")
                },
                toPlayScene: function () {
                    cc.director.loadScene("play")
                }
            }), cc._RF.pop()
        }, {}]
    }, {}, ["Alert", "bingqi", "break_animate", "common", "config", "game", "game_over", "game_result", "home", "kuwu_num", "pile_panel", "pk", "plate_panel", "player", "rank", "result_rank", "start", "login", "share"]);
});