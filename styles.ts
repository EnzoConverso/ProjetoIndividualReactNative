import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    paddingHorizontal: 16,
    paddingBottom: 80,
    position: 'relative',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    backgroundColor: '#4a892c', 
    paddingTop: 45,
    paddingHorizontal: 16,
    paddingBottom: 10,
    marginHorizontal: -16, 
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 8,
    paddingHorizontal: 10,
    height: 44,
    marginRight: 10,
  },
  icon: {
    width: 20,
    height: 20,
    marginRight: 8,
    tintColor: '#555',
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 44,
  },
  filterButtonText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
    marginLeft: 4,
  },

  trailCountContainer: {
    marginBottom: 16,
    marginTop: 10,
  },
  trailCountText: {
    fontSize: 14,
    color: '#555',
  },

  card: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  cardIcon: {
    width: 40,
    height: 40,
    borderRadius: 8,
    marginRight: 12,
  },
  cardTitleContainer: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222',
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  favoriteIcon: {
    width: 24,
    height: 24,
    tintColor: '#888',
  },
  cardStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  statBlock: {
    flex: 1,
  },
  statLabel: {
    fontSize: 12,
    color: '#777',
  },
  statValue: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileImage: {
    width: 24,
    height: 24,
    borderRadius: 12,
    marginRight: 8,
  },
  cardFooterText: {
    fontSize: 14,
    color: '#555',
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111',
    marginBottom: 12,
  },

  imageCard: {
    borderRadius: 8,
    marginBottom: 16,
    overflow: 'hidden',
    position: 'relative',
    height: 200,
    backgroundColor: '#d0d0d0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  imageCardBackground: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  imageCardContent: {
    ...StyleSheet.absoluteFillObject,
    padding: 16,
    justifyContent: 'space-between',
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
  },
  imageCardHeader: {
    marginBottom: 0,
  },
  imageCardTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  imageCardSubtitle: {
    fontSize: 16,
    color: '#ffffff',
  },
  imageCardLink: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'right',
  },

  mapFloatingButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4a892c',
    borderRadius: 25,
    paddingVertical: 12,
    paddingHorizontal: 18,
    position: 'absolute',
    bottom: 100,
    right: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5,
  },
  floatingMapIcon: {
    width: 24,
    height: 24,
    marginRight: 8,
    tintColor: '#ffffff',
  },
  mapButtonText: {
    fontSize: 16,
    color: '#ffffff',
    fontWeight: 'bold',
  },

  footerNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 10,
    paddingBottom: 25,
    backgroundColor: '#ffffff',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 3,
  },
  navButton: {
    alignItems: 'center',
    flex: 1,
  },
  navIcon: {
    width: 24,
    height: 24,
    marginBottom: 2,
    tintColor: '#888',
  },
  navIconActive: {
    tintColor: '#38a169', 
  },
  navText: {
    fontSize: 12,
    color: '#888',
  },
  navTextActive: {
    color: '#38a169',
    fontWeight: 'bold',
  },
});
export default styles;