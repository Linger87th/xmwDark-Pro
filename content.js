function set(el, f) {
    document.querySelectorAll(el).forEach(f);
}
function start() {
    const spans = [...document.querySelectorAll('span')];
    const as = [...document.querySelectorAll('a')];
    const ps = [...document.querySelectorAll('p')];
    const fontFamily = "FangSong_GB2312";
    document.documentElement.style.setProperty("background-color", "#272727", "important");
    document.body.style.setProperty("background-color", "#272727", "important");
    if(!document.getElementById("xmwDarkStyles")) {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = chrome.runtime.getURL('style.css');
        link.id = "xmwDarkStyles";

        document.head.appendChild(link);
    }
    set(`div[class^="homeContainer__"]`, (e) => {
        e.style.backgroundColor = "#272727"
    })
    set(`div[class^="header-inner__"]`, e => {
        if(document.querySelector(`div[class*="header-fixed__"]`)) {
            e.style.setProperty("background-color", "#363636", "important");
        }
        else {
            e.style.setProperty("background-color", "transparent", "important");
        }
    });
    set(`span`, e => {
        e.style.fontFamily = `${fontFamily}, sans-serif`;
    });
    set(`p`, e => {
        e.style.fontFamily = `${fontFamily}, sans-serif`;
    });
    set(`div`, e => {
        e.style.fontFamily = `${fontFamily}, sans-serif`;
    });
    set(`button`, e => {
        e.style.fontFamily = `${fontFamily}, sans-serif`;
    });
    set(`div[class^="xmloginant-btn login-btn login-btn-login xmloginant-btn-primary"]`, e => {
        e.style.backgroundColor = "rgb(56, 56, 56)";
    });
    set(`div[class^="person-components__SettingMain-sc-5l7ffu-1 gaxszO"]`, e => {
        e.style.backgroundColor = "rgb(56, 56, 56)";
    });
    set(`ul[class^="person-components__SettingList-sc-5l7ffu-3 bmguvt"]`, e => {
        e.style.backgroundColor = "rgb(56, 56, 56)";
    });
    set(`ul[class^="person-components__SettingList-sc-5l7ffu-3 gEOgzn"]`, e => {
        e.style.backgroundColor = "rgb(56, 56, 56)";
    });
    set(`ul[class^="person-components__SettingList-sc-5l7ffu-3 fJKmGQ"]`, e => {
        e.style.backgroundColor = "rgb(56, 56, 56)";
    });
    set(`div[class="bindingInfo__"]`, e => {
        e.style.color = "#fff";
    });
    set(`div[class="right__2Qxt7"]`, e => {
        e.style.color = "#fff";
    });
    set(`div[class="ant-form-item-label"]`, e => {
        e.style.setProperty("color", "red", "important")
    });
    set(`div[class^="profile-height__"]`, e => {
        e.style.backgroundColor = "rgb(56, 56, 56)";
    });
    set(`label[for^="avatarImg"][class][title]`, e => {
        e.style.color = "#fff";
    });
    set(`label[for^="nickname"][class^="ant-form-item-required"][title^="昵称"]`, e => {
        e.style.color = "#fff";
    });
    set(`label[for^="sex"][class][title^="性别"]`, e => {
        e.style.color = "#fff";
    });
    set(`label[for^="birthday"][class][title^="出生日期"]`, e => {
        e.style.color = "#fff";
    });
    set(`label[for^="userLocation"][class][title^="所在城市"]`, e => {
        e.style.color = "#fff";
    });
    set(`label[for^="userSchool"][class][title^="所在学校"]`, e => {
        e.style.color = "#fff";
    });
    set(`label[for^="autograph"][class][title^="个性签名"]`, e => {
        e.style.color = "#fff";
    });
    set(`div[class^="large-input__2Otpy"]`, e => {
        e.style.backgroundColor = "#363636";
        e.style.color = "#fff";
    });
    set(`div[class^="work-info"]`, e => {
        e.style.backgroundColor = "#363636";
    });
    set(`a[class^="work-img__"]`, e => {
        e.style.borderColor = "#363636";
    });
    set(`div[class^="userInfoCard__"]`, e => {
        e.style.backgroundColor = "#363636";
    });
    set(`div[class="login-sdk-dialog"]`, e => {
        e.style.backgroundColor = "#363636";
    });
    set(`div[class="xm-sso-components theme-default"]`, e => {
        e.style.backgroundColor = "#363636";
    });

    set(`div[class="xm-sso-tabs2-name electron-title-left"]`, e => {
        e.style.color = "#fff";
    })
    set(`div[class="xm-sso-tabs2-name electron-title-right"]`, e => {
        e.style.color = "#fff";
    })

    let txt = spans.find(span => span.textContent.trim() === '密码登录');
    if(txt) txt.style.borderBottom = "14px solid rgb(141, 165, 209)";
    txt = spans.find(span => span.textContent.trim() === '验证码登录');
    if(txt) txt.style.borderBottom = "14px solid rgb(141, 165, 209)";

    set(`label[class="xmloginant-checkbox-wrapper"]`, e => {
        e.style.color = "#fff";
    });
    set(`a[class^="dropdownLink__"]`, e => {
        e.style.backgroundColor = "#424242";
    });
    set(`span[class^="nickname__"]`, e => {
        e.classList.add("allLink");
    });
    set(`div[class^="nav-content__"]`, e => {
        e.classList.add("allLink");
    });
    set(`div[class^="footer-container__"]`, e => {
        e.style.backgroundColor = "#303030";
    });
    set(`div[class^="topic__"]`, e => {
        e.style.backgroundColor = "#363636";
    });
    set(`div[class^="title__"]`, e => {
        e.style.color = "#fff";
    });
    set(`span[class^="num__"]`, e => {
        e.style.color = "#fff";
    });
    set(`div[class^="user-info-card__NickName-sc-"]`, e => {
        e.style.color = "#fff";
    });
    set(`div[class^="teskDes__"]`, e => {
        e.style.color = "#fff";
    });
    set(`section[class^="studioRight__"]`, e => {
        e.style.backgroundColor = "#363636";
        e.style.borderLeft = "1px solid #424242";
    });
    set(`div[class^="studioLeft__"]`, e => {
        e.style.backgroundColor = "#363636";
        e.style.borderLeft = "1px solid #424242";
    });
    set(`div[class^="studioWokrs__"]`, e => {
        e.style.backgroundColor = "#363636";
    });
    set(`p[class^="studioInfoIntro__"]`, e => {
        e.style.color = "rgb(225, 225, 225)";
    });
    set(`p[class^="studioInfoNum__"]`, e => {
        e.style.color = "rgb(225, 225, 225)";
    });
    set(`span[class^="memberNum__"]`, e => {
        e.style.color = "rgb(225, 225, 225)";
    });
    set(`div[class^="body__"]`, e => {
        e.style.backgroundColor = "#363636";
    });
    set(`div[class^="shareBarBtns__"]`, e => {
        e.style.backgroundColor = "#363636";
    });
    set(`span[class^="shareText__"]`, e => {
        e.style.color = "#fff";
    });
    set(`div[class^="card-item__"]`, e => {
        e.style.backgroundColor = "#363636";
    });
    set(`span[class^="dropdown-link__"]`, e => {
        e.style.backgroundColor = "#424242e7";
        e.style.color = "#fff";
        e.classList.add("allLink");
    });
    set(`span[class^="iconfont icon-shanchu delete-icon__"]`, e => {
        e.classList.add("allLink");
    });
    set(`span[class^="icon-shanchu iconfont delete-icon__"]`, e => {
        e.classList.add("allLink");
    });
    set(`a[class^="dropdown-link__"]`, e => {
        e.style.backgroundColor = "#424242e7";
    });
    set(`li[class^="dropdown-link__"]`, e => {
        e.style.backgroundColor = "#424242e7";
        e.style.color = "#fff";
        e.classList.add("allLink");
    });
    set(`ul[class^="matchNvaList__"]`, e => {
        e.style.backgroundColor = "#424242e7";
    });
    set(`div[class^="bottom-container__"]`, e => {
        e.style.backgroundColor = "#363636";
    });
    set(`div[class^="topheader__NickName-sc-"]`, e => {
        e.style.color = "#fff";
    });
    set(`div[class^="privateSigNoInput__"]`, e => {
        e.style.color = "rgb(225, 225, 225)";
    });
    set(`p[class^="numberTitle__"]`, e => {
        e.style.color = "rgb(225, 225, 225)";
    });
    set(`span[class^="topNumber__"]`, e => {
        e.style.color = "#fff";
    });
    set(`a[class^="dropdown-link-editor__"]`, e => {
        e.style.backgroundColor = "#424242e7";
    });
    set(`div[class^="personContainer__"]`, e => {
        e.style.backgroundColor = "#363636";
    });
    set(`div[class^="tabContent__"]`, e => {
        e.style.backgroundColor = "#363636";
    });
    set(`div[class^="tabs__Tab-"]`, e => {
        e.style.color = "#fff";
        e.classList.add("allLink");
    });
    set(`div[class^="seeMore__"]`, e => {
        e.style.color = "#fff";
    });
    set(`div[class^="right__"]`, e => {
        let url = window.location.href;
        if(!(url == "https://world.xiaomawang.com/w/index" || 
            url.startsWith("https://world.xiaomawang.com/w/explore") ||
            url.startsWith("https://world.xiaomawang.com/w/report") ||
            url.startsWith("https://world.xiaomawang.com/w/market")
        )) e.style.backgroundColor = "#363636";
        else e.style.backgroundColor = "transparent";
        e.style.color = "#fff";
    });
    set(`div[class^="left__"]`, e => {
        e.style.backgroundColor = "#363636";
    });
    set(`div[class^="comment-box__"]`, e => {
        e.style.backgroundColor = "#363636";
    });
    set(`div[class^="child-comment-box__"]`, e => {
        e.style.backgroundColor = "#303030";
    });
    set(`span[class^="comment-item__NickName-sc-"]`, e => {
        e.style.color = "#fff";
        e.classList.add("allLink");
    });
    set(`div[class^="bgImg__"]`, e => {
        e.style.backgroundColor = "#272727";
    });
    set(`div[class^="comment-text__"]`, e => {
        e.style.color = "rgb(200, 200, 200)";
    });
    set(`textarea[class^="input-comment-inner__"]`, e => {
        e.style.backgroundColor = "#363636";
        e.style.color = "rgb(225, 225, 225)";
    });
    set(`textarea[class^="reply-input-content__"]`, e => {
        e.style.backgroundColor = "#363636";
        e.style.color = "rgb(225, 225, 225)";
    });
    set(`div[class^="child-comment-text__"]`, e => {
        e.style.color = "rgb(200, 200, 200)";
    });
    set(`div[class^="comment-number__"]`, e => {
        e.style.color = "rgb(200, 200, 200)";
    });
    set(`span[class^="comment-real-number__"]`, e => {
        e.style.color = "#fff";
    });
    set(`ul[class^="popover-box__"]`, e => {
        e.style.backgroundColor = "#424242";
        e.style.color = "rgb(225, 225, 225)";
    });
    set(`button[class^="able-btn__"]`, e => {
        e.style.backgroundColor = "#363636";
    });
    set(`div[class^="biaoqingBtn__"]`, e => {
        e.style.backgroundColor = "#363636";
        e.style.color = "#fff";
    });
    set(`ul[class^="work-item-copy___StyledUl-"]`, e => {
        e.style.backgroundColor = "#424242e7";
    });
    set(`span[class^="card-item__NickName-sc-"]`, e => {
        e.style.color = "#fff";
    });
    set(`div[class^="imgBox__"]`, e => {
        e.style.backgroundColor = "#424242e7";
        e.style.borderColor = "#fff";
    });
    set(`div[class^="search-container__"]`, e => {
        e.style.backgroundColor = "#272727";
    });
    set(`div[class^="search-box___"]`, e => {
        e.style.backgroundColor = "#363636";
    });
    set(`li[class^="search-item__"]`, e => {
        e.style.color = "#fff";
        e.style.backgroundColor = "#363636";
    });
    set(`span[class^="user-name__"]`, e => {
        e.style.color = "#fff";
    });
    set(`span[class^="ant-pagination-item-ellipsis"]`, e => {
        e.style.color = "#fff";
    });
    set(`li[class^="ant-pagination-item ant-pagination-item-"]`, e => {
        e.style.backgroundColor = "#363636";
        e.style.color = "#fff";
    });
    set(`a[class^="ant-pagination-item-link"]`, e => {
        e.style.backgroundColor = "#363636";
    });
    set(`a`, e => {
        e.classList.add("allLink");
    });
    set(`span[class^="iconfont icon-top backTop__"]`, e => {
        e.style.backgroundColor = "#363636";
    });
    set(`textarea[class^="ant-input privateSig__"]`, e => {
        e.style.backgroundColor = "#363636";
        e.style.color = "rgb(225, 225, 225)";
    });
    set(`div[class^="detailComment__"]`, e => {
        e.style.backgroundColor = "#363636";
        e.style.color = "rgb(225, 225, 225)";
    });
    set(`div[class^="infoBox__"]`, e => {
        e.style.backgroundColor = "#363636";
        e.style.color = "rgb(225, 225, 225)";
    });
    set(`div[class^="intro-title__"]`, e => {
        e.style.color = "#fff";
    });
    set(`div[class^="show-compose__"]`, e => {
        e.style.backgroundColor = "#363636";
    });
    set(`div[class^="intro-item__"]`, e => {
        e.style.color = "rgb(225, 225, 225)";
    });
    set(`span[class^="info-box__NickName-"]`, e => {
        e.style.color = "#fff";
    });
    set(`p[class^="work-title__"]`, e => {
        e.style.color = "rgb(225, 225, 225)";
    });
    set(`div[class^="work-user__"]`, e => {
        e.style.color = "rgb(225, 225, 225)";
    });
    set(`p[class^="show-composeTitle__"]`, e => {
        e.style.color = "#fff";
    });
    set(`button[class^="textBtn__"]`, e => {
        e.style.backgroundColor = "#363636";
        e.style.color = "rgb(200, 200, 200)";
    });
    set(`button[class^="textBtn2__"]`, e => {
        e.style.backgroundColor = "#363636";
        e.style.color = "rgb(200, 200, 200)";
    });
    set(`div[class^="ant-modal-content"]`, e => {
        e.style.backgroundColor = "#424242e7";
    });
    set(`div[class^="visitor__HeaderTitle-sc-"]`, e => {
        e.style.color = "#fff";
    });
    set(`span[class^="textHover__"]`, e => {
        e.style.color = "rgb(200, 200, 200)";
    });
    set(`button[class^="infoBtnMain__"]`, e => {
        e.style.color = "rgb(200, 200, 200)";
    });
    set(`div[class^="message-lists__"]`, e => {
        e.style.backgroundColor = "#363636";
    });
    set(`span[class^="commentContent__"]`, e => {
        e.style.color = "rgb(225, 225, 225)";
    });
    set(`div[class^="work-msg__"]`, e => {
        e.style.backgroundColor = "#424242";
    });
    set(`div[class^="message-nav__MessageNavContainer-sc-"]`, e => {
        e.style.backgroundColor = "#424242";
    });
    set(`li[class^="nav-item__"]`, e => {
        e.style.color = "#fff";
    });
    set(`div[class^="goTaskCenter__"]`, e => {
        e.style.backgroundColor = "#363636";
        e.style.color = "#fff";
    });
    set(`div[class^="friendBox__"]`, e => {
        e.style.backgroundColor = "#363636";
        e.style.color = "#fff";
    });
    set(`div[class^="box__"]`, e => {
        e.style.backgroundColor = "#363636";
        e.style.borderColor = "white";
        e.style.borderWidth = "1px"; 
        e.style.borderStyle = "solid";
        e.style.color = "#fff";
    });
    set(`div[class^="composeTabs__"]`, e => {
        e.style.color = "#fff";
    });
    set(`h1[class^="title__"]`, e => {
        e.style.color = "#fff";
    });
    set(`div[class^="tabBox__"]`, e => {
        e.style.backgroundColor = "#363636";
    });
    set(`div[class^="cardBox__"]`, e => {
        e.style.backgroundColor = "#363636";
    });
    set(`p[class^="studioIntro__"]`, e => {
        e.style.color = "rgb(200, 200, 200)";
    });
    set(`input[class^="ant-input"]`, e => {
        e.style.backgroundColor = "#363636";
        e.style.color = "#fff";
    });
    set(`span[class^="ant-input-suffix"]`, e => {
        e.style.color = "#fff";
    });
    set(`div[class^="taskContainer__"]`, e => {
        e.style.backgroundColor = "#363636";
    });
    set(`span[class^="taskName__"]`, e => {
        e.style.color = "#fff";
    });
    set(`div[class^="taskTypeTitle__"]`, e => {
        e.style.color = "#fff";
    });
    set(`span[class^="earnMonoyNum__"]`, e => {
        e.style.color = "rgb(200, 200, 200)";
    });
    set(`div[class^="taskAction__"]`, e => {
        e.style.backgroundColor = "#424242";
        e.style.color = "#fff";
    });
    set(`div[class^="taskCenterPage__"]`, e => {
        e.style.backgroundColor = "#272727";
    });
    set(`div[class^="ant-modal-body"]`, e => {
        e.style.backgroundColor = "#424242";
    });
    set(`span[class^="content-title"]`, e => {
        e.style.color = "#fff";
    });
    set(`span[class^="content-detail"]`, e => {
        e.style.color = "rgb(225, 225, 225)";
    });
    set(`i[class="anticon anticon-search ant-input-search-icon"]`, e => {
        e.style.color = "#fff";
    });
    set(`span[class^="tag__"]`, e => {
        e.style.backgroundColor = "#424242";
        e.style.color = "#fff";
    });
    set(`div[class^="boarding___StyledDiv3"]`, e => {
        e.style.backgroundColor = "#363636";
    });
    set(`div[class^="boarding___StyledDiv5-sc-"]`, e => {
        e.style.color = "rgb(225, 225, 225)";
    });
    set(`div[class^="tooltipBody__"]`, e => {
        e.style.backgroundColor = "#424242e7";
        e.style.color = "rgb(225, 225, 225)";
    });
    set(`span[class^="totalPrice__"]`, e => {
        e.style.color = "#fff";
    });
    set(`div[class^="market__BtnItem-sc-"]`, e => {
        e.style.color = "#fff";
    });
    set(`span[class^="footerLeftPrice__"]`, e => {
        e.style.color = "#fff";
    });
    set(`div[class^="ordersPage__"]`, e => {
        e.style.backgroundColor = "#272727";
    });
    set(`div[class^="orderCenterMain__"]`, e => {
        e.style.backgroundColor = "#363636";
        e.style.color = "#fff";
    });
    set(`div[class^="orderTitle__"]`, e => {
        e.style.backgroundColor = "#424242";
        e.style.color = "#fff";
    });
    set(`li[class^="current__"]`, e => {
        e.style.color = "rgb(200, 200, 200)";
    });
    set(`div[class^="productName__"]`, e => {
        e.style.color = "#fff";
    });
    set(`div[class^="productIntroduce__"]`, e => {
        e.style.color = "rgb(225, 225, 225)";
    });
    set(`span[class^="button__"]`, e => {
        e.style.color = "#fff";
    });
    set(`div[class^="orderStatus__"]`, e => {
        e.style.color = "rgb(200, 200, 200)";
    });
    set(`div[class^="head__"]`, e => {
        e.style.color = "#fff";
    });
    set(`td[class^="tdHeadStyle__"]`, e => {
        e.style.color = "#fff";
    });
    set(`td[class^="tdBodyStyle__"]`, e => {
        e.style.color = "rgb(225, 225, 225)";
    });
    set(`div[class^="name__"]`, e => {
        e.style.color = "#fff";
    });
    set(`div[class^="introduce__"]`, e => {
        e.style.color = "rgb(200, 200, 200)";
    });
    set(`div[class^="footer__"]`, e => {
        e.style.backgroundColor = "#303030";
        e.style.color = "#fff";
    });
    set(`div[class^="pricePaid__"]`, e => {
        e.style.color = "rgb(200, 200, 200)";
    });
    txt = ps.find(p => p.textContent.trim() === '注意事项');
    if(txt) txt.style.color = "#fff";
    txt = ps.find(p => p.textContent.trim() === '1、虚拟商品兑换后不予退回');
    if(txt) txt.style.color = "rgb(255, 117, 117)";
    txt = ps.find(p => p.textContent.trim() === '2、兑换成功后可以在商城-兑换记录处查看');
    if(txt) txt.style.color = "rgb(200, 200, 200)";
    
    set(`div[class^="footerUnused__"]`, e => {
        e.style.backgroundColor = "#363636";
        e.style.color = "#fff";
    });
    set(`div[class^="bgImg__"]`, e => {
        e.style.backgroundImage = "url('https://community-wscdn.xmwol.com/picture/2b1d2d6cc8e5dae51cbf89245a8a4a3ee7ceea14.png')";
    });
    set(`div[class^="reply-more-button"]`, e => {
        e.style.backgroundColor = "#303030";
    });
    set(`div[class^="monitor-container"]`, e => {
        e.style.setProperty("background-color", "#363636", "important");
    });
    set(`div[class^="reply-input-out__"]`, e => {
        e.style.backgroundColor = "#363636";
    });
    set(`div[class^="content-container__"]`, e => {
        e.style.backgroundColor = "#363636";
    });
    set(`div[class^="information-container__"]`, e => {
        e.style.backgroundColor = "#272727";
    });
    set(`div[class^="header-title__"]`, e => {
        e.style.color = "#fff";
    });
    set(`span[class^="signature__"]`, e => {
        e.style.color = "rgb(200, 200, 200)";
    });
    set(`div[class^="header-detail__"]`, e => {
        e.style.color = "rgb(200, 200, 200)";
    });
    set(`div[class^="follow-btn__"]`, e => {
        e.style.backgroundColor = "#424242";
    });
    set(`span[class^="ql-size-large"]`, e => {
        e.style.color = "#fff";
    });
    set(`div[class^="detail-comment__"]`, e => {
        e.style.backgroundColor = "#363636";
    });
    set(`input[class^="search-input__"]`, e => {
        e.style.backgroundColor = "#424242";
        e.style.color = "#fff";
    });
    set(`ul[class^="search-list__"]`, e => {
        e.style.backgroundColor = "#424242";
        e.style.color = "#fff";
        e.style.borderRadius = "10px";
    });
    set(`h4[class^="title-tag__"]`, e => {
        e.style.color = "#fff";
    });
    set(`div[class^="focus-content__"]`, e => {
        e.style.backgroundColor = "#363636";
    });
    set(`p[class^="work-name__"]`, e => {
        e.style.color = "rgb(225, 225, 225)";
    });
    set(`div[class^="comment-container__"]`, e => {
        e.style.backgroundColor = "#424242";
        e.style.borderRadius = "5px";
    });
    set(`div[class^="talent-box__"]`, e => {
        e.style.backgroundColor = "#363636";
    });
    set(`p[class^="comment-detail__"]`, e => {
        e.style.color = "rgb(200, 200, 200)";
    });
    set(`div[class^="ql-editor"]`, e => {
        e.style.borderRadius = "50px";
    });
    set(`button[class^="reply-input-button__"]`, e => {
        e.style.backgroundColor = "#424242";
    });
    set(`div[class^="comment-content__"]`, e => {
        e.style.borderColor = "#424242";
    });
    set(`div[class^="child-comment-content__"]`, e => {
        e.style.borderBottom = "#424242 1px solid";
    });
    set(`div[class^="comment-number__"]`, e => {
        e.style.borderBottom = "#656565 1px solid";
    });
    set(`div[class^="leftStudioTitle__"]`, e => {
        e.style.color = "#fff";
        e.style.borderBottom = "#656565 1px solid";
    });
    set(`div[class^="leftTitle__"]`, e => {
        e.style.color = "#fff";
        e.style.borderBottom = "#656565 1px solid";
    });
}
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// 初始执行
window.onload = function() {
    start();
};

window.addEventListener('scroll', function() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    document.getElementById("changeColorMod").style.top = `calc(${scrollTop}px + 100vh - 50px)`;
});

const observer = new MutationObserver(start);
observer.observe(document.body, {
	childList: true,
	subtree: true,
	attributes: true,
	attributeFilter: ['style']
});
