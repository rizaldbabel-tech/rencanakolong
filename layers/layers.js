var wms_layers = [];


        var lyr_ESRITopo_0 = new ol.layer.Tile({
            'title': 'ESRI Topo',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_BTSKotaPangkalpinang_1 = new ol.format.GeoJSON();
var features_BTSKotaPangkalpinang_1 = format_BTSKotaPangkalpinang_1.readFeatures(json_BTSKotaPangkalpinang_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BTSKotaPangkalpinang_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BTSKotaPangkalpinang_1.addFeatures(features_BTSKotaPangkalpinang_1);
var lyr_BTSKotaPangkalpinang_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BTSKotaPangkalpinang_1, 
                style: style_BTSKotaPangkalpinang_1,
                popuplayertitle: 'BTS Kota Pangkalpinang',
                interactive: true,
                title: '<img src="styles/legend/BTSKotaPangkalpinang_1.png" /> BTS Kota Pangkalpinang'
            });
var format_BTSKabBangka_2 = new ol.format.GeoJSON();
var features_BTSKabBangka_2 = format_BTSKabBangka_2.readFeatures(json_BTSKabBangka_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BTSKabBangka_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BTSKabBangka_2.addFeatures(features_BTSKabBangka_2);
var lyr_BTSKabBangka_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BTSKabBangka_2, 
                style: style_BTSKabBangka_2,
                popuplayertitle: 'BTS Kab. Bangka',
                interactive: true,
                title: '<img src="styles/legend/BTSKabBangka_2.png" /> BTS Kab. Bangka'
            });
var format_BTSKabBangkaSelatan_3 = new ol.format.GeoJSON();
var features_BTSKabBangkaSelatan_3 = format_BTSKabBangkaSelatan_3.readFeatures(json_BTSKabBangkaSelatan_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BTSKabBangkaSelatan_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BTSKabBangkaSelatan_3.addFeatures(features_BTSKabBangkaSelatan_3);
var lyr_BTSKabBangkaSelatan_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BTSKabBangkaSelatan_3, 
                style: style_BTSKabBangkaSelatan_3,
                popuplayertitle: 'BTS Kab. Bangka Selatan',
                interactive: true,
                title: '<img src="styles/legend/BTSKabBangkaSelatan_3.png" /> BTS Kab. Bangka Selatan'
            });
var format_BTSKabBangkaTengah_4 = new ol.format.GeoJSON();
var features_BTSKabBangkaTengah_4 = format_BTSKabBangkaTengah_4.readFeatures(json_BTSKabBangkaTengah_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BTSKabBangkaTengah_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BTSKabBangkaTengah_4.addFeatures(features_BTSKabBangkaTengah_4);
var lyr_BTSKabBangkaTengah_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BTSKabBangkaTengah_4, 
                style: style_BTSKabBangkaTengah_4,
                popuplayertitle: 'BTS Kab. Bangka Tengah',
                interactive: true,
                title: '<img src="styles/legend/BTSKabBangkaTengah_4.png" /> BTS Kab. Bangka Tengah'
            });
var format_BTSKabBangkaBarat_5 = new ol.format.GeoJSON();
var features_BTSKabBangkaBarat_5 = format_BTSKabBangkaBarat_5.readFeatures(json_BTSKabBangkaBarat_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BTSKabBangkaBarat_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BTSKabBangkaBarat_5.addFeatures(features_BTSKabBangkaBarat_5);
var lyr_BTSKabBangkaBarat_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BTSKabBangkaBarat_5, 
                style: style_BTSKabBangkaBarat_5,
                popuplayertitle: 'BTS Kab. Bangka Barat',
                interactive: true,
                title: '<img src="styles/legend/BTSKabBangkaBarat_5.png" /> BTS Kab. Bangka Barat'
            });
var format_DataPemanfaatanKolong5Tahun_6 = new ol.format.GeoJSON();
var features_DataPemanfaatanKolong5Tahun_6 = format_DataPemanfaatanKolong5Tahun_6.readFeatures(json_DataPemanfaatanKolong5Tahun_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DataPemanfaatanKolong5Tahun_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DataPemanfaatanKolong5Tahun_6.addFeatures(features_DataPemanfaatanKolong5Tahun_6);
var lyr_DataPemanfaatanKolong5Tahun_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DataPemanfaatanKolong5Tahun_6, 
                style: style_DataPemanfaatanKolong5Tahun_6,
                popuplayertitle: 'Data Pemanfaatan Kolong 5 Tahun',
                interactive: true,
                title: '<img src="styles/legend/DataPemanfaatanKolong5Tahun_6.png" /> Data Pemanfaatan Kolong 5 Tahun'
            });
var format_DataPemanfaatanKolong10Tahun_7 = new ol.format.GeoJSON();
var features_DataPemanfaatanKolong10Tahun_7 = format_DataPemanfaatanKolong10Tahun_7.readFeatures(json_DataPemanfaatanKolong10Tahun_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DataPemanfaatanKolong10Tahun_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DataPemanfaatanKolong10Tahun_7.addFeatures(features_DataPemanfaatanKolong10Tahun_7);
var lyr_DataPemanfaatanKolong10Tahun_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DataPemanfaatanKolong10Tahun_7, 
                style: style_DataPemanfaatanKolong10Tahun_7,
                popuplayertitle: 'Data Pemanfaatan Kolong 10 Tahun',
                interactive: true,
                title: '<img src="styles/legend/DataPemanfaatanKolong10Tahun_7.png" /> Data Pemanfaatan Kolong 10 Tahun'
            });
var format_DataPemanfaatanKolong15Tahun_8 = new ol.format.GeoJSON();
var features_DataPemanfaatanKolong15Tahun_8 = format_DataPemanfaatanKolong15Tahun_8.readFeatures(json_DataPemanfaatanKolong15Tahun_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DataPemanfaatanKolong15Tahun_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DataPemanfaatanKolong15Tahun_8.addFeatures(features_DataPemanfaatanKolong15Tahun_8);
var lyr_DataPemanfaatanKolong15Tahun_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DataPemanfaatanKolong15Tahun_8, 
                style: style_DataPemanfaatanKolong15Tahun_8,
                popuplayertitle: 'Data Pemanfaatan Kolong 15 Tahun',
                interactive: true,
                title: '<img src="styles/legend/DataPemanfaatanKolong15Tahun_8.png" /> Data Pemanfaatan Kolong 15 Tahun'
            });

lyr_ESRITopo_0.setVisible(true);lyr_BTSKotaPangkalpinang_1.setVisible(true);lyr_BTSKabBangka_2.setVisible(true);lyr_BTSKabBangkaSelatan_3.setVisible(true);lyr_BTSKabBangkaTengah_4.setVisible(true);lyr_BTSKabBangkaBarat_5.setVisible(true);lyr_DataPemanfaatanKolong5Tahun_6.setVisible(true);lyr_DataPemanfaatanKolong10Tahun_7.setVisible(true);lyr_DataPemanfaatanKolong15Tahun_8.setVisible(true);
var layersList = [lyr_ESRITopo_0,lyr_BTSKotaPangkalpinang_1,lyr_BTSKabBangka_2,lyr_BTSKabBangkaSelatan_3,lyr_BTSKabBangkaTengah_4,lyr_BTSKabBangkaBarat_5,lyr_DataPemanfaatanKolong5Tahun_6,lyr_DataPemanfaatanKolong10Tahun_7,lyr_DataPemanfaatanKolong15Tahun_8];
lyr_BTSKotaPangkalpinang_1.set('fieldAliases', {'KAB_KOTA': 'KAB_KOTA', });
lyr_BTSKabBangka_2.set('fieldAliases', {'KAB_KOTA': 'KAB_KOTA', });
lyr_BTSKabBangkaSelatan_3.set('fieldAliases', {'KAB_KOTA': 'KAB_KOTA', });
lyr_BTSKabBangkaTengah_4.set('fieldAliases', {'KAB_KOTA': 'KAB_KOTA', });
lyr_BTSKabBangkaBarat_5.set('fieldAliases', {'KAB_KOTA': 'KAB_KOTA', });
lyr_DataPemanfaatanKolong5Tahun_6.set('fieldAliases', {'Nama Kolong': 'Nama Kolong', 'Daerah Aliran Sungai (DAS)': 'Daerah Aliran Sungai (DAS)', 'Provinsi': 'Provinsi', 'Kabupaten / Kota': 'Kabupaten / Kota', 'Kecamatan': 'Kecamatan', 'Tahun Mulai Pembangunan': 'Tahun Mulai Pembangunan', 'Tahun Selesai Pembangunan': 'Tahun Selesai Pembangunan', 'Tahun Perencanaan': 'Tahun Perencanaan', 'Dokumen Lingkungan': 'Dokumen Lingkungan', 'Lahan': 'Lahan', 'Desain': 'Desain', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Jenis Pemanfaatan': 'Jenis Pemanfaatan', });
lyr_DataPemanfaatanKolong10Tahun_7.set('fieldAliases', {'Nama Kolong': 'Nama Kolong', 'Daerah Aliran Sungai (DAS)': 'Daerah Aliran Sungai (DAS)', 'Provinsi': 'Provinsi', 'Kabupaten / Kota': 'Kabupaten / Kota', 'Kecamatan': 'Kecamatan', 'Tahun Mulai Pembangunan': 'Tahun Mulai Pembangunan', 'Tahun Selesai Pembangunan': 'Tahun Selesai Pembangunan', 'Tahun Perencanaan': 'Tahun Perencanaan', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Jenis Pemanfaatan': 'Jenis Pemanfaatan', });
lyr_DataPemanfaatanKolong15Tahun_8.set('fieldAliases', {'Nama Kolong': 'Nama Kolong', 'Daerah Aliran Sungai (DAS)': 'Daerah Aliran Sungai (DAS)', 'Provinsi': 'Provinsi', 'Kabupaten / Kota': 'Kabupaten / Kota', 'Kecamatan': 'Kecamatan', 'Tahun Mulai Pembangunan': 'Tahun Mulai Pembangunan', 'Tahun Selesai Pembangunan': 'Tahun Selesai Pembangunan', 'Tahun Perencanaan': 'Tahun Perencanaan', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Jenis Pemanfaatan': 'Jenis Pemanfaatan', });
lyr_BTSKotaPangkalpinang_1.set('fieldImages', {'KAB_KOTA': 'TextEdit', });
lyr_BTSKabBangka_2.set('fieldImages', {'KAB_KOTA': 'TextEdit', });
lyr_BTSKabBangkaSelatan_3.set('fieldImages', {'KAB_KOTA': 'TextEdit', });
lyr_BTSKabBangkaTengah_4.set('fieldImages', {'KAB_KOTA': 'TextEdit', });
lyr_BTSKabBangkaBarat_5.set('fieldImages', {'KAB_KOTA': 'TextEdit', });
lyr_DataPemanfaatanKolong5Tahun_6.set('fieldImages', {'Nama Kolong': 'TextEdit', 'Daerah Aliran Sungai (DAS)': 'TextEdit', 'Provinsi': 'TextEdit', 'Kabupaten / Kota': 'TextEdit', 'Kecamatan': 'TextEdit', 'Tahun Mulai Pembangunan': 'Range', 'Tahun Selesai Pembangunan': 'Range', 'Tahun Perencanaan': 'TextEdit', 'Dokumen Lingkungan': 'TextEdit', 'Lahan': 'TextEdit', 'Desain': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', 'Jenis Pemanfaatan': 'TextEdit', });
lyr_DataPemanfaatanKolong10Tahun_7.set('fieldImages', {'Nama Kolong': 'TextEdit', 'Daerah Aliran Sungai (DAS)': 'TextEdit', 'Provinsi': 'TextEdit', 'Kabupaten / Kota': 'TextEdit', 'Kecamatan': 'TextEdit', 'Tahun Mulai Pembangunan': 'Range', 'Tahun Selesai Pembangunan': 'Range', 'Tahun Perencanaan': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', 'Jenis Pemanfaatan': 'TextEdit', });
lyr_DataPemanfaatanKolong15Tahun_8.set('fieldImages', {'Nama Kolong': 'TextEdit', 'Daerah Aliran Sungai (DAS)': 'TextEdit', 'Provinsi': 'TextEdit', 'Kabupaten / Kota': 'TextEdit', 'Kecamatan': 'TextEdit', 'Tahun Mulai Pembangunan': 'Range', 'Tahun Selesai Pembangunan': 'Range', 'Tahun Perencanaan': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', 'Jenis Pemanfaatan': 'TextEdit', });
lyr_BTSKotaPangkalpinang_1.set('fieldLabels', {'KAB_KOTA': 'inline label - visible with data', });
lyr_BTSKabBangka_2.set('fieldLabels', {'KAB_KOTA': 'inline label - visible with data', });
lyr_BTSKabBangkaSelatan_3.set('fieldLabels', {'KAB_KOTA': 'inline label - visible with data', });
lyr_BTSKabBangkaTengah_4.set('fieldLabels', {'KAB_KOTA': 'inline label - visible with data', });
lyr_BTSKabBangkaBarat_5.set('fieldLabels', {'KAB_KOTA': 'inline label - always visible', });
lyr_DataPemanfaatanKolong5Tahun_6.set('fieldLabels', {'Nama Kolong': 'inline label - visible with data', 'Daerah Aliran Sungai (DAS)': 'inline label - visible with data', 'Provinsi': 'inline label - visible with data', 'Kabupaten / Kota': 'inline label - visible with data', 'Kecamatan': 'inline label - visible with data', 'Tahun Mulai Pembangunan': 'inline label - visible with data', 'Tahun Selesai Pembangunan': 'inline label - visible with data', 'Tahun Perencanaan': 'inline label - visible with data', 'Dokumen Lingkungan': 'inline label - visible with data', 'Lahan': 'inline label - visible with data', 'Desain': 'inline label - visible with data', 'Latitude': 'inline label - visible with data', 'Longitude': 'inline label - visible with data', 'Jenis Pemanfaatan': 'inline label - visible with data', });
lyr_DataPemanfaatanKolong10Tahun_7.set('fieldLabels', {'Nama Kolong': 'inline label - visible with data', 'Daerah Aliran Sungai (DAS)': 'inline label - visible with data', 'Provinsi': 'inline label - visible with data', 'Kabupaten / Kota': 'inline label - visible with data', 'Kecamatan': 'inline label - visible with data', 'Tahun Mulai Pembangunan': 'inline label - visible with data', 'Tahun Selesai Pembangunan': 'inline label - visible with data', 'Tahun Perencanaan': 'inline label - visible with data', 'Latitude': 'inline label - visible with data', 'Longitude': 'inline label - visible with data', 'Jenis Pemanfaatan': 'inline label - visible with data', });
lyr_DataPemanfaatanKolong15Tahun_8.set('fieldLabels', {'Nama Kolong': 'inline label - visible with data', 'Daerah Aliran Sungai (DAS)': 'inline label - visible with data', 'Provinsi': 'inline label - visible with data', 'Kabupaten / Kota': 'inline label - visible with data', 'Kecamatan': 'inline label - visible with data', 'Tahun Mulai Pembangunan': 'inline label - visible with data', 'Tahun Selesai Pembangunan': 'inline label - visible with data', 'Tahun Perencanaan': 'inline label - visible with data', 'Latitude': 'inline label - visible with data', 'Longitude': 'inline label - visible with data', 'Jenis Pemanfaatan': 'inline label - visible with data', });
lyr_DataPemanfaatanKolong15Tahun_8.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});