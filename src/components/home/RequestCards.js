import React from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { Button, Title, Paragraph, Card, Badge, Avatar } from 'react-native-paper';
import { theme } from '../../theme/theme';

export const MyRequestCard = ({ request, onCancel, onComplete, onChat }) => (
  <Card style={[
    styles.requestCard,
    { 
      backgroundColor: request.status === 'completed' ? '#e8f5e8' : 
                      request.status === 'cancelled' ? '#ffeaea' : 
                      theme.colors.primaryContainer,
      borderLeftWidth: 4,
      borderLeftColor: request.status === 'completed' ? theme.colors.safeGreen :
                      request.status === 'cancelled' ? theme.colors.error :
                      theme.colors.primary
    }
  ]}>
    <Card.Content>
      <View style={styles.requestHeader}>
        <View style={styles.requestInfo}>
          <View style={styles.nameContainer}>
            <Avatar.Text 
              size={40} 
              label="Me"
              style={[styles.avatar, { backgroundColor: theme.colors.primary }]}
            />
            <View style={styles.nameAndDistance}>
              <Title style={styles.requesterName}>
                {request.isAnonymous ? 'My Anonymous Request' : 'My Request'}
              </Title>
              <Paragraph style={styles.distance}>
                {request.timeAgo} • Status: {request.status}
              </Paragraph>
            </View>
          </View>
          <Badge 
            style={[
              styles.urgencyBadge,
              { backgroundColor: request.urgency === 'high' ? theme.colors.errorRed : 
                request.urgency === 'medium' ? theme.colors.warningOrange : theme.colors.safeGreen }
            ]}
          >
            {request.urgency}
          </Badge>
        </View>
        
        <Paragraph style={styles.helpType}>
          🆘 {request.helpType}
        </Paragraph>
        
        {request.description && (
          <Paragraph style={[styles.helpType, { fontStyle: 'italic', marginTop: 4, fontSize: 12 }]}>
            "{request.description}"
          </Paragraph>
        )}

        {request.status === 'accepted' && request.helperName && (
          <Paragraph style={[styles.helpType, { color: theme.colors.safeGreen, marginTop: 4 }]}>
            ✅ Being helped by {request.helperName}
          </Paragraph>
        )}
        
        {request.status === 'active' && (
          <View style={{ flexDirection: 'row', gap: 8, marginTop: 12 }}>
            <Button
              mode="outlined"
              onPress={() => onCancel(request.id)}
              style={{ borderColor: theme.colors.error, flex: 1 }}
              textColor={theme.colors.error}
            >
              ❌ Cancel
            </Button>
            <Button
              mode="contained"
              onPress={() => onComplete(request.id)}
              style={{ backgroundColor: theme.colors.safeGreen, flex: 1 }}
            >
              ✅ Complete
            </Button>
          </View>
        )}

        {request.status === 'accepted' && request.chatRoomId && (
          <View style={{ flexDirection: 'row', gap: 8, marginTop: 12 }}>
            <Button
              mode="contained"
              onPress={() => onChat(request)}
              style={{ backgroundColor: theme.colors.primary, flex: 1 }}
            >
              💬 Chat
            </Button>
            <Button
              mode="contained"
              onPress={() => onComplete(request.id)}
              style={{ backgroundColor: theme.colors.safeGreen, flex: 1 }}
            >
              ✅ Complete
            </Button>
          </View>
        )}

        {request.status === 'completed' && (
          <View style={[styles.statusMessageContainer, { backgroundColor: '#d4edda', borderColor: theme.colors.safeGreen, marginTop: 12 }]}>
            <Paragraph style={[styles.statusMessage, { color: theme.colors.safeGreen }]}>
              ✅ Request Completed - Thank you for using our service!
            </Paragraph>
          </View>
        )}

        {request.status === 'cancelled' && (
          <View style={[styles.statusMessageContainer, { backgroundColor: '#f8d7da', borderColor: theme.colors.error, marginTop: 12 }]}>
            <Paragraph style={[styles.statusMessage, { color: theme.colors.error }]}>
              ❌ Request Cancelled
            </Paragraph>
          </View>
        )}
      </View>
    </Card.Content>
  </Card>
);

export const NearbyRequestCard = ({ request, currentUser, onAccept, onChat }) => (
  <Card style={[
    styles.requestCard,
    request.isAccepted && { backgroundColor: theme.colors.surface, opacity: 0.7 }
  ]}>
    <Card.Content>
      <View style={styles.requestHeader}>
        <View style={styles.requestInfo}>
          <View style={styles.nameContainer}>
            <Avatar.Text 
              size={40} 
              label={request.isAnonymous ? 'A' : (request.requesterName ? request.requesterName.charAt(0) : '?')}
              style={styles.avatar}
            />
            <View style={styles.nameAndDistance}>
              <Title style={[
                styles.requesterName,
                request.isAccepted && { color: theme.colors.disabled }
              ]}>
                {request.requesterName}
              </Title>
              <Paragraph style={[
                styles.distance,
                request.isAccepted && { color: theme.colors.disabled }
              ]}>
                {request.distance} away • {request.timeAgo}
              </Paragraph>
            </View>
          </View>
          <Badge 
            style={[
              styles.urgencyBadge,
              request.isAccepted 
                ? { backgroundColor: theme.colors.surfaceVariant }
                : { backgroundColor: request.urgency === 'high' ? theme.colors.errorRed : theme.colors.warningOrange }
            ]}
          >
            {request.isAccepted ? 'helped' : request.urgency}
          </Badge>
        </View>
        
        <Paragraph style={[
          styles.helpType,
          request.isAccepted && { color: theme.colors.disabled }
        ]}>
          Needs: {request.helpType}
        </Paragraph>
        
        {request.isAccepted && request.helperName && (
          <Paragraph style={[styles.helpType, { fontStyle: 'italic', marginTop: 4 }]}>
            Being helped by {request.helperName} ✅
          </Paragraph>
        )}
        
        <View style={styles.requestActions}>
          {request.isAccepted ? (
            <View style={{ flexDirection: 'row', gap: 8 }}>
              {request.helperId === currentUser?.uid && request.chatRoomId && (
                <Button
                  mode="contained"
                  onPress={() => onChat(request)}
                  style={[styles.acceptButton, { backgroundColor: theme.colors.primary, flex: 1 }]}
                  contentStyle={styles.buttonContent}
                >
                  💬 Open Chat
                </Button>
              )}
              <Button
                mode="outlined"
                style={[styles.acceptButton, { flex: request.helperId === currentUser?.uid ? 1 : undefined }]}
                contentStyle={styles.buttonContent}
                disabled
              >
                {request.helperId === currentUser?.uid ? "You're Helping" : 'Already Helped'}
              </Button>
            </View>
          ) : (
            <Button
              mode="contained"
              onPress={() => onAccept(request.id)}
              style={styles.acceptButton}
              contentStyle={styles.buttonContent}
            >
              Accept & Help
            </Button>
          )}
        </View>
      </View>
    </Card.Content>
  </Card>
);

const styles = StyleSheet.create({
  requestCard: {
    marginBottom: 16,
    borderRadius: 16,
    elevation: 2,
    backgroundColor: theme.colors.surface,
  },
  requestHeader: {
    gap: 8,
  },
  requestInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  nameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    backgroundColor: theme.colors.secondaryContainer,
    marginRight: 12,
  },
  nameAndDistance: {
    flex: 1,
  },
  requesterName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  distance: {
    fontSize: 12,
    color: theme.colors.placeholder,
    marginTop: 2,
  },
  urgencyBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    fontSize: 12,
  },
  helpType: {
    fontSize: 15,
    color: theme.colors.text,
    fontWeight: '500',
  },
  requestActions: {
    marginTop: 12,
  },
  acceptButton: {
    borderRadius: 8,
  },
  buttonContent: {
    paddingVertical: 4,
  },
  statusMessageContainer: {
    padding: 8,
    borderRadius: 8,
    borderWidth: 1,
  },
  statusMessage: {
    fontSize: 12,
    textAlign: 'center',
    fontWeight: 'bold',
  }
});
