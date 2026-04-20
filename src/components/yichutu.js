function getDist(Measurement, Rect) {
    // 从比例定位到绝对定位
    const [x, y] = Measurement.split(',').map(Number);
    const r = JSON.parse(JSON.stringify(Rect));
    for (const key in r) {
        r[key].X *= x;
        r[key].Y *= y;
    }
    return r;
}

function getScale(Measurement, Rect) {
    // 从绝对定位到比例定位
    const [x, y] = Measurement.split(',').map(Number);
    const r = JSON.parse(JSON.stringify(Rect));
    for (const key in r) {
        r[key].X /= x;
        r[key].Y /= y;
    }
    return r;
}

function dw根据定位点计算比例(Rect, LR = 1, UD = 0) {
    // 默认的比例是以左下角定位的
    // 如果需要以右下角定位,就应该是1-x,y
    // LR表示X轴定位点,0表示左,1表示右
    // UD表示Y轴定位点,0表示下,1表示上
    const r = JSON.parse(JSON.stringify(Rect));
    for (const key in r) {
        r[key].X = Math.abs(LR - r[key].X);
        r[key].Y = Math.abs(UD - r[key].Y);
    }
    return r;
}

export function 易出图配置文件处理管理(frames,eq_list, LR = 1, UD = 0){
    // list2:{'A0': 'A1', 'A1': 'A1', 'A2': 'A1', 'A3': 'A1', 'A4': '不处理'} // 所有可能的图幅列表
    // eq_list={'A0': 'A1', 'A1': 'A1', 'A2': 'A1', 'A3': 'A1', 'A4': '不处理'}
    for (const [key, value] of Object.entries(eq_list)) {
        if (value === '不处理') {
            continue;
        }
        // 查找对应的frames
        let new_dict = [];
        for (let f of frames) {
            if (f['Name'].includes(key)) {
                new_dict.push(f);
            } else if (value === f['Name']) {
                new_dict.push(f);
            }
        }
        易出图配置文件处理(new_dict,  LR, UD, value);
    }
    return frames;
}

export function 易出图配置文件处理(frames, LR = 1, UD = 0, tm = 'A1') {
    // eq_list 是各种图幅对应的模板
    // 主函数
    // 在这里接受配置文件,对齐点,模板文件

    // 先找到 tm 图幅
    let tmFrames;
    for (const f of frames) {
        if (f.Name === tm) {
            tmFrames = JSON.parse(JSON.stringify(f));
            break;
        }
    }
    if (!tmFrames) throw new Error('模板图幅名错误');

    // 对模板处理
    ['ItemRect', 'TitleRect', 'NumberRect', 'SizeRect'].forEach(name => {
        if (tmFrames[name]) {
            tmFrames[name] = dw根据定位点计算比例(tmFrames[name], LR, UD); // 根据定位点换算
            tmFrames[name] = getDist(tmFrames.Measurement, tmFrames[name]);
        }
    });

    // 挨个处理整个文件
    for (const rect of frames) {
        ['ItemRect', 'TitleRect', 'NumberRect', 'SizeRect'].forEach(name => {
            if (tmFrames[name]) {
                rect[name] = getScale(rect.Measurement, tmFrames[name]);
                rect[name] = dw根据定位点计算比例(rect[name], LR, UD); // 再换算成左下角定位
            } else {
                rect[name] = tmFrames[name]
            }
        });
    }

    // console.log(JSON.stringify(frames))
    return frames;
    // fs.writeFileSync('frame.json', JSON.stringify(frames));
}