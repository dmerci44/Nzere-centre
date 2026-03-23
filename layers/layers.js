var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Polynzerecentre_1 = new ol.format.GeoJSON();
var features_Polynzerecentre_1 = format_Polynzerecentre_1.readFeatures(json_Polynzerecentre_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Polynzerecentre_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Polynzerecentre_1.addFeatures(features_Polynzerecentre_1);
var lyr_Polynzerecentre_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Polynzerecentre_1, 
                style: style_Polynzerecentre_1,
                popuplayertitle: 'Poly nzere centre',
                interactive: true,
                title: '<img src="styles/legend/Polynzerecentre_1.png" /> Poly nzere centre'
            });
var format_Numeroord_2 = new ol.format.GeoJSON();
var features_Numeroord_2 = format_Numeroord_2.readFeatures(json_Numeroord_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Numeroord_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Numeroord_2.addFeatures(features_Numeroord_2);
var lyr_Numeroord_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Numeroord_2, 
                style: style_Numeroord_2,
                popuplayertitle: 'Numero ord',
                interactive: true,
                title: '<img src="styles/legend/Numeroord_2.png" /> Numero ord'
            });
var format_Ruisseau_3 = new ol.format.GeoJSON();
var features_Ruisseau_3 = format_Ruisseau_3.readFeatures(json_Ruisseau_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Ruisseau_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Ruisseau_3.addFeatures(features_Ruisseau_3);
var lyr_Ruisseau_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Ruisseau_3, 
                style: style_Ruisseau_3,
                popuplayertitle: 'Ruisseau',
                interactive: true,
                title: '<img src="styles/legend/Ruisseau_3.png" /> Ruisseau'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_Polynzerecentre_1.setVisible(true);lyr_Numeroord_2.setVisible(true);lyr_Ruisseau_3.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_Polynzerecentre_1,lyr_Numeroord_2,lyr_Ruisseau_3];
lyr_Polynzerecentre_1.set('fieldAliases', {'Nze': 'Nze', });
lyr_Numeroord_2.set('fieldAliases', {'Num': 'Num', });
lyr_Ruisseau_3.set('fieldAliases', {'rui': 'rui', });
lyr_Polynzerecentre_1.set('fieldImages', {'Nze': '', });
lyr_Numeroord_2.set('fieldImages', {'Num': '', });
lyr_Ruisseau_3.set('fieldImages', {'rui': '', });
lyr_Polynzerecentre_1.set('fieldLabels', {'Nze': 'no label', });
lyr_Numeroord_2.set('fieldLabels', {'Num': 'no label', });
lyr_Ruisseau_3.set('fieldLabels', {'rui': 'no label', });
lyr_Ruisseau_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});