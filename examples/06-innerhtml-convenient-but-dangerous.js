// a visitor wrote <img src=x onerror="stealCookies()">
comment.innerHTML = text;    // the code of the attacker will run
comment.textContent = text;  // it will be just text
