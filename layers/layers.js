var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_GG_1 = new ol.format.GeoJSON();
var features_GG_1 = format_GG_1.readFeatures(json_GG_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GG_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GG_1.addFeatures(features_GG_1);
var lyr_GG_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GG_1, 
                style: style_GG_1,
                popuplayertitle: 'GG',
                interactive: true,
                title: '<img src="styles/legend/GG_1.png" /> GG'
            });
var format_gg_2 = new ol.format.GeoJSON();
var features_gg_2 = format_gg_2.readFeatures(json_gg_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_gg_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_gg_2.addFeatures(features_gg_2);
var lyr_gg_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_gg_2, 
                style: style_gg_2,
                popuplayertitle: 'เหม็น — gg',
                interactive: true,
                title: '<img src="styles/legend/gg_2.png" /> เหม็น — gg'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_GG_1.setVisible(true);lyr_gg_2.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_GG_1,lyr_gg_2];
lyr_GG_1.set('fieldAliases', {'�ӴѺ': '�ӴѺ', '�Ţ���': '�Ţ���', '�����������': '�����������', '���������ѧ���': '���������ѧ���', '�Ҥ� (�������)': '�Ҥ� (�������)', '�ӹǹ��������� (����)': '�ӹǹ��������� (����)', });
lyr_gg_2.set('fieldAliases', {'fid': 'fid', '�ӴѺ': '�ӴѺ', '�Ţ���': '�Ţ���', '�����������': '�����������', '���������ѧ���': '���������ѧ���', '�Ҥ� (�������)': '�Ҥ� (�������)', '�ӹǹ��������� (����)': '�ӹǹ��������� (����)', });
lyr_GG_1.set('fieldImages', {'�ӴѺ': '', '�Ţ���': '', '�����������': '', '���������ѧ���': '', '�Ҥ� (�������)': '', '�ӹǹ��������� (����)': '', });
lyr_gg_2.set('fieldImages', {'fid': '', '�ӴѺ': '', '�Ţ���': '', '�����������': '', '���������ѧ���': '', '�Ҥ� (�������)': '', '�ӹǹ��������� (����)': '', });
lyr_GG_1.set('fieldLabels', {'�ӴѺ': 'no label', '�Ţ���': 'no label', '�����������': 'no label', '���������ѧ���': 'no label', '�Ҥ� (�������)': 'no label', '�ӹǹ��������� (����)': 'no label', });
lyr_gg_2.set('fieldLabels', {'fid': 'no label', '�ӴѺ': 'no label', '�Ţ���': 'no label', '�����������': 'no label', '���������ѧ���': 'no label', '�Ҥ� (�������)': 'no label', '�ӹǹ��������� (����)': 'no label', });
lyr_gg_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});