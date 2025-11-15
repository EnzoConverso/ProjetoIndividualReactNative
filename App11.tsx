import React from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, TextInput } from 'react-native';
import styles from './styles';
import mapIcon from './assets/trilha.jpg'
import tipoIcon from './assets/andando.png';
import vegetaIcon from './assets/vegeta.jpg';
import recordIcon from './assets/gravar.png';
import profileIcon from './assets/perfil.png';
import SearchIcon from './assets/lupa.png';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.mapContainer}>
        <Image 
          source={mapIcon} 
          style={styles.mapBackground}
          resizeMode="cover"
        />
      </View>

      <View style={styles.contentBody}>
        
        <Text style={styles.trailTitle}>
          Travessia Petrópolis x Teresópolis 
        </Text>

        <View style={styles.statsContainer}>
          <View style={styles.statBoxFirst}>
            <Image source={tipoIcon} style={styles.statIcon} />
            <Text style={styles.statValueText}>Trekking</Text>
          </View>

          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Distância</Text>
            <Text style={styles.statValueText}>é + de 8 mil</Text>
          </View>

          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Desnível +</Text>
            <Text style={styles.statValueText}>2.359 m</Text>
          </View>
        </View>

        <View style={styles.divider} />

        <Text style={styles.sectionLabel}>AUTOR</Text>
        
        <View style={styles.authorRow}>
          <Image source={vegetaIcon} style={styles.authorAvatar} />
          <View style={styles.authorInfo}>
            <Text style={styles.authorName}>Enzo o desbravador da Natureza</Text>
            <View style={styles.premiumBadge}>
              <Text style={styles.premiumText}>PREMIUM</Text>
            </View>
            <TouchableOpacity>
               <Text style={styles.linkText}>Veja mais trilhas deste autor {'>'}</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.actionButtonsRow}>
          <TouchableOpacity style={styles.greenActionButton}>
            <Text style={styles.greenButtonText}>➤ Seguir esta trilha</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.outlineActionButton}>
            <Text style={styles.outlineButtonText}>⏱ Envie para o...</Text>
          </TouchableOpacity>
        </View>

      </View>

   
      <View style={styles.footerNav}>
        <TouchableOpacity style={styles.navButton}>
          <Image source={SearchIcon} style={styles.navIcon} />
          <Text style={[styles.navText, styles.navTextActive]}>Explorar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navButton}>
           <Image source={recordIcon} style={styles.navIcon} />
          <Text style={styles.navText}>Gravar trilha</Text>
        </TouchableOpacity>

        <TouchableOpacity  style={styles.navButton}>
          <Image source={profileIcon} style={styles.navIcon} />
          <Text style={styles.navText}>Perfil</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}