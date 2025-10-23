import React, { useState } from 'react';
import { View, FlatList, Modal, Text, TouchableOpacity, StyleSheet } from 'react-native';
import ImageItem from '../components/ImageItem';

export default function GalleryScreen({ navigation }) {
  const [images, setImages] = useState([
    { id: '1', uri: 'https://picsum.photos/200/200?random=1' },
    { id: '2', uri: 'https://picsum.photos/200/200?random=2' },
    { id: '3', uri: 'https://picsum.photos/200/200?random=3' },
    { id: '4', uri: 'https://picsum.photos/200/200?random=4' },
  ]);

  const [selectedImage, setSelectedImage] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  const handleLongPress = (image) => {
    setSelectedImage(image);
    setModalVisible(true);
  };

  const handleDelete = () => {
    setImages((prev) => prev.filter((img) => img.id !== selectedImage.id));
    setModalVisible(false);
  };

  const renderItem = ({ item }) => (
    <ImageItem
      item={item}
      onPress={(img) => navigation.navigate('Imagem', { uri: img.uri })}
      onLongPress={handleLongPress}
    />
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={images}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={2}
      />

      {/* Modal de confirmação de exclusão */}
      <Modal
        transparent
        visible={modalVisible}
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalText}>Excluir esta imagem?</Text>

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.btn, styles.btnCancel]}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.btnText}>Cancelar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.btn, styles.btnDelete]}
                onPress={handleDelete}
              >
                <Text style={styles.btnText}>Excluir</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: '#fff',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalBox: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    width: 260,
  },
  modalText: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center',
    fontWeight: '500',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  btn: {
    padding: 10,
    borderRadius: 8,
    flex: 1,
  },
  btnCancel: {
    backgroundColor: '#aaa',
    marginRight: 5,
  },
  btnDelete: {
    backgroundColor: '#d11a2a',
    marginLeft: 5,
  },
  btnText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '600',
  },
});
