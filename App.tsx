import React from 'react';
import {StyleSheet,Text,View, Image,TextInput,TouchableOpacity,} from 'react-native';
import styles from './styles';
import SearchIcon from './assets/lupa.png';
import FilterIcon from './assets/filtro.png';
import FavoriteIcon from './assets/favoritar.png';
import vegetaIcon from './assets/vegeta.jpg';
import alicateIcon from './assets/alicate.jpg';
import tipoIcon from './assets/andando.png';
import mapIcon from './assets/mapa.png';
import recordIcon from './assets/gravar.png';
import profileIcon from './assets/perfil.png';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.searchBar}>
          <Image
            source={SearchIcon} 
            style={styles.icon}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Encontre trilhas"
            placeholderTextColor="#888"
          />
        </View>
        <TouchableOpacity style={styles.filterButton}>
          <Image
            source={FilterIcon} 
            style={styles.icon}
          />
          <Text style={styles.filterButtonText}>Filtros</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.trailCountContainer}>
        <Text style={styles.trailCountText}>70.816.897 trilhas</Text>
      </View>
      <TouchableOpacity style={styles.card}>
        <View style={styles.cardHeader}>
          <Image
            source={tipoIcon} 
            style={styles.cardIcon}
          />
          <View style={styles.cardTitleContainer}>
            <Text style={styles.cardTitle}>Petrópolis x Teresópolis</Text>
            <Text style={styles.cardSubtitle}>Trekking</Text>
          </View>
          <Image
            source={FavoriteIcon}
            style={styles.favoriteIcon}
          />
        </View>

        <View style={styles.cardStats}>
          <View style={styles.statBlock}>
            <Text style={styles.statLabel}>Distância</Text>
            <Text style={styles.statValue}>+ de 8 mil</Text>
          </View>
          <View style={styles.statBlock}>
            <Text style={styles.statLabel}>Desnível Posit...</Text>
            <Text style={styles.statValue}>1.831 m</Text>
          </View>
          <View style={styles.statBlock}>
            <Text style={styles.statLabel}>TrailRank</Text>
            <Text style={styles.statValue}>13</Text>
          </View>
        </View>

        <View style={styles.cardFooter}>
          <Image
            source={vegetaIcon} 
            style={styles.profileImage}
          />
          <Text style={styles.cardFooterText}>Enzo o desbravador da Natureza</Text>
        </View>
      </TouchableOpacity>

      <Text style={styles.sectionTitle}>Lugar do dia</Text>
      <TouchableOpacity style={styles.imageCard}>
        <Image
          source={alicateIcon}
          style={styles.imageCardBackground}
        />
        <View style={styles.imageCardContent}>
          <View style={styles.imageCardHeader}>
            <Text style={styles.imageCardTitle}>Morro do Alicate</Text>
            <Text style={styles.imageCardSubtitle}>⛰️ Pico</Text>
          </View>
          <Text style={styles.imageCardLink}>Ver trilhas {'>'}</Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity style={styles.mapFloatingButton}>
        <Image
            source={mapIcon} 
            style={styles.floatingMapIcon}
        />
        <Text style={styles.mapButtonText}>Ver mapa</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card}>
        <View style={styles.cardHeader}>
          <Image
            source={tipoIcon} 
            style={styles.cardIcon}
          />
          <View style={styles.cardTitleContainer}>
            <Text style={styles.cardTitle}>Cobiçado x Ventania</Text>
            <Text style={styles.cardSubtitle}>Trekking</Text>
          </View>
          <Image
            source={FavoriteIcon}
            style={styles.favoriteIcon}
          />
        </View>
      </TouchableOpacity>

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

